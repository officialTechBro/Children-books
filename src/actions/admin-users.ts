"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { MOCK_PERMISSIONS } from "@/lib/fixtures";
import { writeAuditEvent } from "@/modules/audit";
import { requirePermission } from "@/modules/authorization";
import { hashPassword } from "@/server/auth/password";
import { prisma } from "@/server/db/prisma";

const createUserSchema = z
  .object({
    accountType: z.enum(["USER", "ADMIN"]),
    confirmPassword: z.string(),
    email: z.email("Enter a valid email address."),
    fullName: z.string().trim().min(2, "Enter the user’s full name."),
    password: z
      .string()
      .min(12, "Use at least 12 characters.")
      .regex(/[A-Z]/, "Include an uppercase letter.")
      .regex(/[a-z]/, "Include a lowercase letter.")
      .regex(/[0-9]/, "Include a number."),
    permissions: z.array(z.string()).max(50),
  })
  .superRefine((values, context) => {
    if (values.password !== values.confirmPassword) {
      context.addIssue({
        code: "custom",
        message: "Passwords do not match.",
        path: ["confirmPassword"],
      });
    }
    if (values.accountType === "ADMIN" && values.permissions.length === 0) {
      context.addIssue({
        code: "custom",
        message: "Select at least one administrative permission.",
        path: ["permissions"],
      });
    }
  });

export interface CreateAdminUserState {
  success: boolean;
  message: string;
  fieldErrors?: Record<string, string[]>;
}

function databaseActorId(actorId: string): string | null {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(actorId)
    ? actorId
    : null;
}

export async function createAdminManagedUser(
  _previousState: CreateAdminUserState,
  formData: FormData,
): Promise<CreateAdminUserState> {
  const actor = await requirePermission("roles:manage");
  if (!actor.roles.includes("super-admin")) {
    return { success: false, message: "Only a super admin can create managed accounts." };
  }

  const parsed = createUserSchema.safeParse({
    accountType: formData.get("accountType"),
    confirmPassword: formData.get("confirmPassword"),
    email: formData.get("email"),
    fullName: formData.get("fullName"),
    password: formData.get("password"),
    permissions: formData.getAll("permissions"),
  });
  if (!parsed.success) {
    return {
      success: false,
      message: "Review the highlighted account details.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const values = parsed.data;
  const normalizedEmail = values.email.trim().toLowerCase();
  const selectedPermissions = [...new Set(values.permissions)];
  const knownPermissions = new Set<string>(MOCK_PERMISSIONS);
  if (selectedPermissions.some((permission) => !knownPermissions.has(permission))) {
    return {
      success: false,
      message: "One or more selected permissions are not recognized.",
      fieldErrors: { permissions: ["Select permissions from the available list."] },
    };
  }

  try {
    const passwordHash = await hashPassword(values.password);
    const created = await prisma.$transaction(async (transaction) => {
      const existing = await transaction.user.findUnique({
        where: { email: normalizedEmail },
        select: { id: true },
      });
      if (existing) throw new Error("EMAIL_EXISTS");

      const user = await transaction.user.create({
        data: {
          name: values.fullName,
          email: normalizedEmail,
          emailVerified: new Date(),
          passwordHash,
          lastAuthenticatedAt: null,
        },
        select: { id: true, email: true },
      });

      let roleId: string;
      if (values.accountType === "USER") {
        const role = await transaction.role.upsert({
          where: { key: "user" },
          create: {
            key: "user",
            name: "User",
            description: "Customer storefront account",
            isSystem: true,
          },
          update: {},
          select: { id: true },
        });
        roleId = role.id;
      } else {
        const allowedPermissions = await transaction.permission.findMany({
          where: { key: { in: selectedPermissions } },
          select: { id: true, key: true },
        });
        const foundKeys = new Set(allowedPermissions.map((permission) => permission.key));
        const missingKeys = selectedPermissions.filter((permission) => !foundKeys.has(permission));
        const createdPermissions = await Promise.all(
          missingKeys.map((key) =>
            transaction.permission.create({
              data: { key, description: `Administrative capability: ${key}` },
              select: { id: true, key: true },
            }),
          ),
        );
        const permissions = [...allowedPermissions, ...createdPermissions];
        const role = await transaction.role.create({
          data: {
            key: `admin-${user.id}`,
            name: `Admin · ${values.fullName}`,
            description: "Custom least-privilege administrator role",
            permissions: {
              create: permissions.map((permission) => ({
                permission: { connect: { id: permission.id } },
              })),
            },
          },
          select: { id: true },
        });
        roleId = role.id;
      }

      await transaction.userRoleGrant.create({
        data: {
          userId: user.id,
          roleId,
          grantedBy: databaseActorId(actor.id),
          reason: "Account created by super admin",
        },
      });
      return user;
    });

    await writeAuditEvent({
      actor: {
        userId: databaseActorId(actor.id),
        sessionId: actor.sessionId,
        roleKeys: actor.roles,
      },
      action: "user.create",
      entityType: "User",
      entityId: created.id,
      result: "ALLOWED",
      after: {
        accountType: values.accountType,
        email: created.email,
        permissions: values.accountType === "ADMIN" ? selectedPermissions : [],
      },
      reason: "Super-admin managed account creation",
    });
    revalidatePath("/admin/settings/roles");
    return { success: true, message: `${values.fullName} was created successfully.` };
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_EXISTS") {
      return {
        success: false,
        message: "An account already exists for this email address.",
        fieldErrors: { email: ["Use a different email address."] },
      };
    }
    return {
      success: false,
      message: "The account could not be saved. Check the database connection and try again.",
    };
  }
}
