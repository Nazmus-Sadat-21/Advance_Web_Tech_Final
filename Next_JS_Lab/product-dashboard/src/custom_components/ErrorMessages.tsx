type ErrorMessagesProps = {
  messages: string[];
};

export default function ErrorMessages({ messages }: ErrorMessagesProps) {
  if (messages.length === 0) {
    return null;
  }

  return (
    <ul
      role="alert"
      className="rounded-md border border-red-400 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-700 dark:bg-red-950 dark:text-red-200"
    >
      {messages.map((message) => (
        <li key={message}>{message}</li>
      ))}
    </ul>
  );
}
