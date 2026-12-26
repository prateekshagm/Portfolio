import { PROFILE } from '../data/portfolioData';

const FOCUS_AREAS = [
  {
    index: '01',
    title: 'Deep Learning & Vision',
    description:
      'Building Convolutional Neural Networks in Python to turn visual inputs into reliable classifications.',
  },
  {
    index: '02',
    title: 'AI-Powered Web Apps',
    description:
      'Pairing modern web interfaces, Firebase authentication, and prompt engineering to ship useful products.',
  },
  {
    index: '03',
    title: 'Smart Connected Systems',
    description:
      'Bridging sensors and automated control logic in IoT prototypes built for real-world responsiveness.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-white/[0.07] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#8B92AB]">01. About</p>
            <h2
              id="about-heading"
              className="mt-4 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.16] tracking-[-0.025em] text-[#F4F4F8] [text-wrap:balance]"
            >
              Curious about intelligence, focused on building real products.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="max-w-2xl text-base leading-[1.8] text-[#D0D4E4] sm:text-lg">
              {PROFILE.about}
            </p>

            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
              {FOCUS_AREAS.map((area) => (
                <div key={area.index} className="space-y-2.5">
                  <span className="font-mono text-xs tabular-nums text-indigo-300/85">
                    {area.index}
                  </span>
                  <h3 className="font-display text-base font-medium text-[#F4F4F8]">
                    {area.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9CA3BC]">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
