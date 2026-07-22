import { AppLink } from "@/components/navigation/AppLink";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";

interface StateProps {
  title: string;
  description: string;
  action?: { label: string; href?: string; onClick?: () => void };
}
function StatePanel({ title, description, action, icon }: StateProps & { icon: React.ReactNode }) {
  return (
    <Card className="mx-auto max-w-lg text-center">
      <CardContent>
        <div aria-hidden="true" className="mb-3 text-3xl">
          {icon}
        </div>
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="mt-2 text-muted-foreground">{description}</p>
        {action && (
          <div className="mt-5">
            {action.href ? (
              <AppLink appearance="button" href={action.href}>
                {action.label}
              </AppLink>
            ) : (
              <Button onClick={action.onClick}>{action.label}</Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
export function LoadingState({ label = "Loading content" }: { label?: string }) {
  return (
    <div role="status" className="flex min-h-48 items-center justify-center">
      <Spinner className="size-8" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
export function EmptyState(props: StateProps) {
  return <StatePanel {...props} icon="◇" />;
}
export function ErrorState(props: StateProps) {
  return <StatePanel {...props} icon="!" />;
}
export function ForbiddenState(props: Partial<StateProps>) {
  return (
    <StatePanel
      title={props.title ?? "Access restricted"}
      description={props.description ?? "You do not have permission to view this area."}
      action={props.action}
      icon="⊘"
    />
  );
}
export function OfflineState(props: Partial<StateProps>) {
  return (
    <StatePanel
      title={props.title ?? "You’re offline"}
      description={props.description ?? "Check your connection and try again."}
      action={props.action}
      icon="↯"
    />
  );
}
export function SuccessState(props: StateProps) {
  return (
    <Alert>
      <AlertTitle>{props.title}</AlertTitle>
      <AlertDescription>{props.description}</AlertDescription>
    </Alert>
  );
}
