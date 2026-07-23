import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function RecoveryForm() {
  return (
    <form className="space-y-4">
      <div>
        <Label htmlFor="recovery-email">Email address</Label>
        <Input
          id="recovery-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className="mt-2"
          required
        />
      </div>
      <p className="text-sm leading-6 text-muted-foreground">
        We always show the same response so account details are not exposed.
      </p>
      <Button type="submit" className="w-full">
        Send secure recovery link
      </Button>
    </form>
  );
}
