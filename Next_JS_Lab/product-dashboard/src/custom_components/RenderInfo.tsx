type RenderInfoProps = {
  label: string;
};

// Server Component: the time is the moment the server created this HTML.
export default function RenderInfo({ label }: RenderInfoProps) {
  return (
    <p className="rounded-md bg-gray-200 px-4 py-2 text-sm dark:bg-gray-800">
      {label}: {new Date().toLocaleTimeString()}
    </p>
  );
}
