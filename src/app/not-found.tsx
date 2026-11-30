import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { btn, nudge } from "@/lib/ui";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col items-start justify-center gap-6 px-4 py-24 sm:px-5">
      <span className="eyebrow">Error 404</span>
      <h1 className="h-page">
        This page took a <span className="text-coral-text">wrong turn.</span>
      </h1>
      <p className="max-w-[560px] text-lg text-slate">The link may be old or mistyped. Let’s get you back on track.</p>
      <Link href="/" className={btn.dark}>
        Back home <ArrowRight className={nudge} />
      </Link>
    </main>
  );
}
