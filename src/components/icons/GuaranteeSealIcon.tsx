export function GuaranteeSealIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Selo de Garantia de 60 dias"
    >
      <defs>
        <radialGradient id="gold_gradient_guarantee" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="60%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#ca8a04" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#gold_gradient_guarantee)" stroke="#eab308" strokeWidth="2" />
      <text
        x="50"
        y="38"
        textAnchor="middle"
        fontSize="24"
        fontWeight="bold"
        fill="#422006"
        fontFamily="Poppins, sans-serif"
      >
        60
      </text>
      <text
        x="50"
        y="55"
        textAnchor="middle"
        fontSize="10"
        fontWeight="bold"
        fill="#422006"
        fontFamily="Poppins, sans-serif"
      >
        DIAS DE
      </text>
      <text
        x="50"
        y="70"
        textAnchor="middle"
        fontSize="10"
        fontWeight="bold"
        fill="#422006"
        fontFamily="Poppins, sans-serif"
      >
        GARANTIA
      </text>
    </svg>
  );
}
