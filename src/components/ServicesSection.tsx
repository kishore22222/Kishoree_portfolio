import FadeIn from './FadeIn';

const SERVICES = [
  {
    number: '01',
    title: 'Full Stack Development',
    description:
      'Building complete web applications end-to-end — from database design to polished UI — using the MERN stack. Every layer connected, every feature production-ready.',
  },
  {
    number: '02',
    title: 'Frontend Development',
    description:
      'Crafting fast, responsive interfaces with React and Tailwind that look sharp on every screen. Clean code, smooth interactions, and a UI users actually enjoy.',
  },
  {
    number: '03',
    title: 'Backend Development',
    description:
      'Designing robust REST APIs with Node.js and Express — handling authentication, business logic, and MongoDB databases that scale with your product.',
  },
  {
    number: '04',
    title: 'AI Integration',
    description:
      'Wiring real AI capabilities into web products using the Gemini API — from conversational assistants to intelligent, voice-powered SaaS tools like Shifra AI.',
  },
  {
    number: '05',
    title: 'Web App Deployment',
    description:
      'Taking apps from local to live — configuring Vercel and Render deployments with proper environment variables, CORS, and production-grade setup that actually works.',
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn y={40}>
        <h2
          className="text-center font-black uppercase text-[#0C0C0C] mb-16 sm:mb-20 md:mb-28 leading-none"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div
              className="flex flex-row items-start gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12 group"
              style={{
                borderTop: '1px solid rgba(12, 12, 12, 0.15)',
                ...(i === SERVICES.length - 1
                  ? { borderBottom: '1px solid rgba(12, 12, 12, 0.15)' }
                  : {}),
              }}
            >
              <div
                className="shrink-0 font-black leading-none transition-all duration-500 group-hover:scale-110"
                style={{
                  fontSize: 'clamp(3rem, 10vw, 140px)',
                  background: 'linear-gradient(135deg, #0C0C0C 0%, #555 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {service.number}
              </div>

              <div className="flex flex-col gap-3 sm:gap-4 md:gap-5 pt-2 sm:pt-3 md:pt-4">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight relative inline-block w-fit"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.title}
                  <span className="absolute left-0 -bottom-1 h-px w-0 bg-[#0C0C0C]/60 transition-all duration-500 group-hover:w-full" />
                </h3>
                <p
                  className="font-light leading-relaxed text-[#0C0C0C] max-w-2xl transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                    opacity: 0.6,
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
