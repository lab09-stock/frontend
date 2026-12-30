import { Button } from "./ui/Button";
import { Loading } from "./ui/Loading";

type LoadFeedbackProps = {
  text: string;
  error: string;
  onRetry: () => void;
};

/** O que mostrar enquanto os dados da tela não chegaram. */
export function LoadFeedback({ text, error, onRetry }: LoadFeedbackProps) {
  if (!error) return <Loading text={text} />;

  return (
    <div role="alert" className="flex flex-col items-start gap-3">
      <p className="text-sm text-red-600">{error}</p>
      <Button onClick={onRetry}>Tentar novamente</Button>
    </div>
  );
}
