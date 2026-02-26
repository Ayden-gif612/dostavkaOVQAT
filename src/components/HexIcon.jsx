export default function HexIcon() {
  return (
    <div
      style={{ clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)' }}
      className="w-8 h-8 bg-[#065E7C] flex items-center justify-center flex-shrink-0"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M12 3L19 7V17L12 21L5 17V7L12 3Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="3" fill="white"/>
      </svg>
    </div>
  )
}