export default function Loading() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 py-20">
      <div className="animate-pulse space-y-8">
        <div className="h-64 rounded-2xl bg-[#e2ded3]/70" />
        <div className="grid gap-6 md:grid-cols-3">
          <div className="h-44 rounded-xl bg-[#e2ded3]/70" />
          <div className="h-44 rounded-xl bg-[#e2ded3]/70" />
          <div className="h-44 rounded-xl bg-[#e2ded3]/70" />
        </div>
      </div>
    </div>
  );
}
