export default function Logo({ className = "h-12", light = false }: { className?: string; light?: boolean }) {
  const primaryColor = "#FF5F05";
  const darkColor = light ? "#FFFFFF" : "#1A1A1A";

  return (
    <svg 
      viewBox="0 0 400 220" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Roof Structure */}
      <path 
        d="M20 80 L180 20 L340 80" 
        stroke={primaryColor} 
        strokeWidth="12" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <path 
        d="M40 90 L180 40 L320 90" 
        stroke={darkColor} 
        strokeWidth="8" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />

      {/* "Fly" Text */}
      <text 
        x="60" 
        y="145" 
        fill={darkColor} 
        style={{ font: 'bold 85px Arial, sans-serif' }}
      >
        Fly
      </text>

      {/* Swiss Cross Square */}
      <rect x="205" y="85" width="60" height="60" rx="4" fill={primaryColor} />
      <path 
        d="M235 100 V130 M220 115 H250" 
        stroke="white" 
        strokeWidth="10" 
        strokeLinecap="round" 
      />

      {/* "DÉMÉNAGEMENT" Text */}
      <text 
        x="55" 
        y="190" 
        fill={darkColor} 
        style={{ font: 'bold 36px Arial, sans-serif', letterSpacing: '1px' }}
      >
        DÉMÉNAGEMENT
      </text>

      {/* Star and Underline */}
      <path d="M55 200 H340" stroke={primaryColor} strokeWidth="2" />
      <path 
        d="M35 205 L42 185 L49 205 L30 193 L54 193 Z" 
        fill={primaryColor} 
      />
    </svg>
  );
}
