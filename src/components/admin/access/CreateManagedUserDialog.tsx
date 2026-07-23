"use client";

import { CheckCircle2, Plus, ShieldCheck, UserRound } from "lucide-react";
import { useActionState, useState } from "react";

import {
  createAdminManagedUser,
  type CreateAdminUserState,
} from "@/actions/admin-users";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CreateManagedUserDialogProps {
  permissions: readonly string[];
}

const initialCreateAdminUserState: CreateAdminUserState = {
  success: false,
  message: "",
};

function permissionLabel(permission: string): string {
  return permission
    .split(":")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" · ");
}

export function CreateManagedUserDialog({ permissions }: CreateManagedUserDialogProps) {
  const [open, setOpen] = useState(false);
  const [accountType, setAccountType] = useState<"USER" | "ADMIN">("USER");
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [state, formAction, pending] = useActionState(
    createAdminManagedUser,
    initialCreateAdminUserState,
  );

  function togglePermission(permission: string, checked: boolean): void {
    setSelectedPermissions((current) =>
      checked
        ? [...new Set([...current, permission])]
        : current.filter((item) => item !== permission),
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="lg" />}>
        <Plus aria-hidden="true" />
        Create account
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
              <UserRound aria-hidden="true" className="size-5" />
            </span>
            Create a managed account
          </DialogTitle>
          <DialogDescription>
            Add a customer or an administrator. Admin access is limited to the permissions you
            select.
          </DialogDescription>
        </DialogHeader>

        <form action={formAction} className="space-y-5">
          <input type="hidden" name="accountType" value={accountType} />
          {selectedPermissions.map((permission) => (
            <input key={permission} type="hidden" name="permissions" value={permission} />
          ))}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="managed-account-type">Account type</Label>
              <Select
                value={accountType}
                onValueChange={(value) => {
                  const type = value as "USER" | "ADMIN";
                  setAccountType(type);
                  if (type === "USER") setSelectedPermissions([]);
                }}
              >
                <SelectTrigger id="managed-account-type" className="h-10 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USER">User</SelectItem>
                  <SelectItem value="ADMIN">Admin</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Users shop on the storefront; admins receive selected dashboard access.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="managed-full-name">Full name</Label>
              <Input
                id="managed-full-name"
                name="fullName"
                autoComplete="name"
                aria-invalid={Boolean(state.fieldErrors?.fullName)}
                required
              />
              {state.fieldErrors?.fullName?.map((error) => (
                <p key={error} className="text-xs text-destructive">
                  {error}
                </p>
              ))}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="managed-email">Email address</Label>
              <Input
                id="managed-email"
                name="email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(state.fieldErrors?.email)}
                required
              />
              {state.fieldErrors?.email?.map((error) => (
                <p key={error} className="text-xs text-destructive">
                  {error}
                </p>
              ))}
            </div>

            <div className="space-y-2">
              <Label htmlFor="managed-password">Temporary password</Label>
              <Input
                id="managed-password"
                name="password"
                type="password"
                autoComplete="new-password"
                aria-invalid={Boolean(state.fieldErrors?.password)}
                required
              />
              {state.fieldErrors?.password?.map((error) => (
                <p key={error} className="text-xs text-destructive">
                  {error}
                </p>
              ))}
            </div>

            <div className="space-y-2">
              <Label htmlFor="managed-confirm-password">Confirm password</Label>
              <Input
                id="managed-confirm-password"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                aria-invalid={Boolean(state.fieldErrors?.confirmPassword)}
                required
              />
              {state.fieldErrors?.confirmPassword?.map((error) => (
                <p key={error} className="text-xs text-destructive">
                  {error}
                </p>
              ))}
            </div>
          </div>

          {accountType === "ADMIN" ? (
            <fieldset className="rounded-2xl border bg-muted/25 p-4">
              <legend className="px-1 text-sm font-semibold">Admin permissions</legend>
              <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck aria-hidden="true" className="size-4" />
                Select only the capabilities this administrator needs.
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {permissions.map((permission) => {
                  const checked = selectedPermissions.includes(permission);
                  return (
                    <Label
                      key={permission}
                      className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border bg-background px-3 py-2 font-normal hover:border-primary/40"
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(value) => togglePermission(permission, value === true)}
                      />
                      <span className="font-mono text-xs">{permissionLabel(permission)}</span>
                    </Label>
                  );
                })}
              </div>
              {state.fieldErrors?.permissions?.map((error) => (
                <p key={error} className="mt-2 text-xs text-destructive">
                  {error}
                </p>
              ))}
            </fieldset>
          ) : null}

          {state.message ? (
            <Alert variant={state.success ? "default" : "destructive"}>
              {state.success ? (
                <CheckCircle2 aria-hidden="true" />
              ) : (
                <ShieldCheck aria-hidden="true" />
              )}
              <AlertTitle>
                {state.success ? "Account created" : "Unable to create account"}
              </AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          ) : null}

          <DialogFooter className="mx-0 mb-0 px-0 pb-0">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={pending}>
              {pending ? "Creating account…" : "Create account"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
