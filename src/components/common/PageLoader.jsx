export default function PageLoader() {
  return (
    <div
      className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-3 bg-white px-4"
      role="status"
      aria-label="Loading page"
    >
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-full border-2 border-[#E4E7EC]" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#268C08] border-r-[#8CD923]" />
      </div>
      <span className="text-xs font-medium tracking-wider text-[#667085] uppercase">
        Loading
      </span>
    </div>
  );
}
