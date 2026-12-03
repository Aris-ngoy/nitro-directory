export default function LibrariesSkeleton() {
  return (
    <div role="status" className="grid gap-3.5">
      <span className="sr-only">Loading packages</span>
      {Array.from({ length: 8 }, (_, index) => (
        <div key={index} aria-hidden="true" className="bg-paper-raised border-rule h-[130px] animate-pulse border" />
      ))}
    </div>
  );
}
