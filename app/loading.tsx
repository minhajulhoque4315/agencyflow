export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center bg-shell px-4 text-center">
      <div>
        <div className="mx-auto size-12 animate-pulse rounded-md bg-forest" />
        <p className="mt-4 text-sm font-semibold text-stone-600">Loading AgencyFlow OS...</p>
      </div>
    </div>
  );
}
