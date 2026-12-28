interface ErrorViewProps {
  message?: string;
  onRetry: () => void;
}

export function ErrorView({
  message = "문제가 발생했습니다. 잠시 후 다시 시도해 주세요.",
  onRetry,
}: ErrorViewProps) {
  return (
    <div role="alert" className="flex flex-col items-center gap-4 p-6 text-center">
      <p>{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="cursor-pointer rounded border border-gray-300 px-4 py-2"
      >
        다시 시도
      </button>
    </div>
  );
}
