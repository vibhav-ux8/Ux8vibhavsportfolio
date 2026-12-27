const RINGS = [34, 62, 90, 118, 146];

/** Two sets of rings, each with its own centre, and the ground they come to share. */
export function Meeting({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 440 300" fill="none" stroke="currentColor" strokeWidth={1} className={className}>
      <clipPath id="meeting-shared"><circle cx={148} cy={150} r={146} /></clipPath>
      {RINGS.map((r) => <circle key={`a${r}`} cx={148} cy={150} r={r} opacity={0.35} />)}
      {RINGS.map((r) => <circle key={`b${r}`} cx={292} cy={150} r={r} opacity={0.35} />)}
      <g clipPath="url(#meeting-shared)">
        <circle cx={292} cy={150} r={146} fill="currentColor" fillOpacity={0.06} strokeWidth={1.75} />
      </g>
      <clipPath id="meeting-shared-b"><circle cx={292} cy={150} r={146} /></clipPath>
      <g clipPath="url(#meeting-shared-b)"><circle cx={148} cy={150} r={146} strokeWidth={1.75} /></g>
      <circle cx={148} cy={150} r={4} fill="currentColor" stroke="none" />
      <circle cx={292} cy={150} r={4} fill="currentColor" stroke="none" />
    </svg>
  );
}
