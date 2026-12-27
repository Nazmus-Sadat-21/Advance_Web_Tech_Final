export default function AboutPage() {
  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">About</h1>
      <p>
        Product Inventory is a dashboard for viewing and managing products. It
        is built with Next.js, TypeScript and Tailwind CSS.
      </p>
      <p>Name: {process.env.STUDENT_NAME}</p>
      <p>ID: {process.env.STUDENT_ID}</p>
    </>
  );
}
