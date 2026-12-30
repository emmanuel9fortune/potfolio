export default function LineMotif({ tone = "light", className = "" }) {
  const stroke = tone === "dark" ? "rgba(246,247,244,.32)" : "rgba(17,23,19,.22)";
  const accent = tone === "dark" ? "#B8F34A" : "#789D2D";

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      className={`line-motif pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <g fill="none" strokeLinecap="round">
        <path className="line-motif-track" d="M-90 226 C170 60 340 354 605 220 S1070 60 1510 252" stroke={stroke} />
        <path className="line-motif-flow line-motif-flow-one" d="M-90 226 C170 60 340 354 605 220 S1070 60 1510 252" stroke={accent} />
        <path className="line-motif-track" d="M-110 650 C180 438 395 782 695 605 S1130 410 1510 650" stroke={stroke} />
        <path className="line-motif-flow line-motif-flow-two" d="M-110 650 C180 438 395 782 695 605 S1130 410 1510 650" stroke={accent} />
        <path className="line-motif-track line-motif-vertical" d="M1120 -80 C900 170 1310 330 1090 515 S910 740 1110 980" stroke={stroke} />
        <path className="line-motif-flow line-motif-flow-three line-motif-vertical" d="M1120 -80 C900 170 1310 330 1090 515 S910 740 1110 980" stroke={accent} />
      </g>
      <circle className="line-motif-node" cx="605" cy="220" r="3" fill={accent} />
      <circle className="line-motif-node line-motif-node-late" cx="695" cy="605" r="3" fill={accent} />
    </svg>
  );
}
