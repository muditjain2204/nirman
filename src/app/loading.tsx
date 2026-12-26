export default function RootLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className="min-h-[60vh] bg-[#130c08] px-4 py-16 text-[#f7f5f0] sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1440px] animate-pulse space-y-6">
        <div className="h-6 w-36 rounded-full bg-white/10" />
        <div className="h-12 w-full max-w-2xl rounded-2xl bg-white/10" />
        <div className="h-5 w-full max-w-lg rounded-xl bg-white/5" />
        <div className="grid grid-cols-1 gap-5 pt-6 md:grid-cols-3">
          <div className="h-48 rounded-2xl bg-white/[0.06]" />
          <div className="h-48 rounded-2xl bg-white/[0.06]" />
          <div className="h-48 rounded-2xl bg-white/[0.06]" />
        </div>
      </div>
    </div>
  );
}
