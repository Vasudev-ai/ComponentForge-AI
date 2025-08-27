export default function LovableIcon({ className }: { className?: string }) {
  return (
    <span className={`inline-block h-8 w-8 ${className}`}>
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#e94057', stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: '#8a2387', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#f27121', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <path 
          d="M16 28C10.477 28 6 23.523 6 18C6 12.477 10.477 8 16 8C21.523 8 26 12.477 26 18C26 20.73 24.933 23.213 23.235 25M16 4C21.523 4 26 8.477 26 14C26 16.73 24.933 19.213 23.235 21" 
          stroke="url(#grad1)" 
          strokeWidth="3" 
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
