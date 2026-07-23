import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function StepUpForm() {
  return (
    <form className="space-y-4">
      <div>
        <Label htmlFor="step-up-password">Password</Label>
        <Input
          id="step-up-password"
          name="password"
          type="password"
          autoComplete="current-password"
          className="mt-2"
          required
        />
      </div>
      <Button type="submit" className="w-full">
        Confirm my identity
      </Button>
    </form>
  );
}
