// The two-arrow hover icon (.d-arr). On hover of the parent .d-btn the first arrow flies
// out to the top right and the second slides in from the bottom left.

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export default function ArrowSwap() {
  return (
    <span className="d-arr" aria-hidden="true">
      <Arrow />
      <Arrow />
    </span>
  );
}

// The drawn tick shown after the call-back form is sent.
export function Check() {
  return (
    <svg className="d-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
