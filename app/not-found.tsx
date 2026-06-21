import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-shell px-4 text-center">
      <div>
        <p className="text-sm font-bold uppercase text-clay">404</p>
        <h1 className="mt-3 text-4xl font-black text-ink">Page not found</h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-stone-600">
          This workspace route does not exist yet.
        </p>
        <Link className="mt-6 inline-flex" href="/">
          <Button>Return Home</Button>
        </Link>
      </div>
    </main>
  );
}
