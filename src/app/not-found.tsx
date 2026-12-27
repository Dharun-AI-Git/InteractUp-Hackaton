import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center px-6 pt-32">
      <div className="text-center">
        <p className="font-display text-7xl font-normal gradient-text">404</p>
        <h1 className="mt-4 font-display text-3xl font-normal tracking-tight">
          This room doesn't exist.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">
          The page moved or never existed. Head back to the main stage and pick a door.
        </p>
        <Link href="/" className="btn btn-primary mt-7 px-6 py-3">
          <ArrowLeft className="h-4 w-4" />
          Back to InteractUp
        </Link>
      </div>
    </section>
  );
}
