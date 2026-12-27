type ProductSkeletonsProps = {
  count?: number;
};

// Gray pulsing cards shown while products are loading.
export default function ProductSkeletons({ count = 6 }: ProductSkeletonsProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="h-56 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800"
        />
      ))}
    </div>
  );
}
