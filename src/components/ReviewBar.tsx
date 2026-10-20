import { isReview } from '@/content/site';

/** Shown on every page of the review build so it is never mistaken for the launch site. */
export function ReviewBar() {
  if (!isReview) return null;
  return (
    <div className="bg-ink text-white">
      <p className="container-x flex h-8 items-center justify-center gap-2 text-center text-[0.78rem] leading-snug">
        <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
        <span className="sm:hidden">Review version. Not the launch website.</span>
        <span className="hidden sm:inline">Review version for BGL approval. Draft content is shown; this is not the launch website.</span>
      </p>
    </div>
  );
}
