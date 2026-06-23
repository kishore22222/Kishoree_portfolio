const ROW_ONE = [
  'MERN Stack', 'React', 'Node.js', 'Express.js', 'MongoDB',
  'Full Stack Dev', 'Gemini API', 'Firebase', 'Tailwind CSS', 'Redux',
  'REST APIs', 'Shifra AI', 'Vercel', 'Render', 'JWT Auth',
];

const ROW_TWO = [
  'JavaScript', 'TypeScript', 'C++', 'Python', 'Git & GitHub',
  'AI Integration', 'SaaS Builder', 'Francis Xavier', '2026 Batch',
  'Framer Motion', 'Vite', 'Responsive UI', 'Open to Work', 'CSS3', 'HTML5',
];

const STAR = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="shrink-0 opacity-40">
    <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
  </svg>
);

interface MarqueeRowProps {
  items: string[];
  direction: 'left' | 'right';
  speed?: number;
}

const MarqueeRow = ({ items, direction, speed = 40 }: MarqueeRowProps) => {
  const doubled = [...items, ...items, ...items, ...items];
  const animName = direction === 'left' ? 'marqueeLeft' : 'marqueeRight';

  return (
    <div className="flex overflow-hidden">
      <div
        className="flex shrink-0 gap-0"
        style={{ animation: `${animName} ${speed}s linear infinite` }}
      >
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-4 px-4">
            {STAR}
            <span
              className="shrink-0 whitespace-nowrap font-black uppercase tracking-widest"
              style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1.1rem)' }}
            >
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const MarqueeSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#0C0C0C] py-16 sm:py-20 md:py-24 flex flex-col gap-5">

      {/* Divider line top */}
      <div className="w-full border-t border-[#D7E2EA]/10" />

      {/* Row 1 — white text */}
      <div className="text-[#D7E2EA]">
        <MarqueeRow items={ROW_ONE} direction="left" speed={35} />
      </div>

      {/* Row 2 — outlined style */}
      <div style={{
        WebkitTextStroke: '1px rgba(215,226,234,0.4)',
        color: 'transparent',
      }}>
        <MarqueeRow items={ROW_TWO} direction="right" speed={28} />
      </div>

      {/* Row 3 — white text again, faster */}
      <div className="text-[#D7E2EA]">
        <MarqueeRow items={[...ROW_ONE].reverse()} direction="left" speed={45} />
      </div>

      {/* Divider line bottom */}
      <div className="w-full border-t border-[#D7E2EA]/10" />

      <style>{`
        @keyframes marqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
};

export default MarqueeSection;