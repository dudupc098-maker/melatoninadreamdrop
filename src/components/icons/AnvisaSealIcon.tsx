export function AnvisaSealIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Selo Aprovado pela ANVISA"
    >
      <defs>
        <radialGradient id="gold_gradient" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="60%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#ca8a04" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#gold_gradient)" stroke="#eab308" strokeWidth="2" />
      <text
        x="50"
        y="45"
        textAnchor="middle"
        fontSize="12"
        fontWeight="bold"
        fill="#422006"
        fontFamily="Poppins, sans-serif"
      >
        APROVADO
      </text>
      <text
        x="50"
        y="60"
        textAnchor="middle"
        fontSize="10"
        fontWeight="bold"
        fill="#422006"
        fontFamily="Poppins, sans-serif"
      >
        PELA ANVISA
      </text>
    </svg>
  );
}
