type ErrorMessagesProps = {
  messages: string[];
};

export default function ErrorMessages({ messages }: ErrorMessagesProps) {
  if (messages.length === 0) {
    return null;
  }

  return (
    <ul role="alert">
      {messages.map((message) => (
        <li key={message}>{message}</li>
      ))}
    </ul>
  );
}
