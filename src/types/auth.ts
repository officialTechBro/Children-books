export type AuthMode = "login" | "signup";

export interface AuthFormValues {
  confirmPassword?: string;
  email: string;
  fullName?: string;
  password: string;
  remember: boolean;
  terms: boolean;
}
