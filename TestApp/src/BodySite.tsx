import type { View } from "./Types";

type HeroProps = {
  onNavigate: (view: View) => void;
};

function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="flex flex-col items-center text-center px-6 pt-10 pb-10 lg:pt-16 lg:pb-16">
      <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-black max-w-3xl leading-tight">
        Landing page title
      </h1>
      <p className="text-base sm:text-xl text-gray-400 mt-6">
        And a subheading describing your site, too
      </p>
      <button
        onClick={() => onNavigate("contact")}
        className="bg-black text-white text-sm font-medium px-6 py-3 rounded-md mt-8"
      >
        Send form
      </button>
    </section>
  );
}

function HeroImage() {
  return (
    <section className="px-0">
      <img
        src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=1600&q=80"
        alt="Friends sharing a meal outdoors"
        className="w-full h-[220px] sm:h-[340px] lg:h-[500px] object-cover"
      />
    </section>
  );
}

const testimonials = [
  {
    quote: "A terrific piece of praise",
    name: "Name",
    description: "Description",
    avatar: "https://i.pravatar.cc/80?img=12",
  },
  {
    quote: "A fantastic bit of feedback",
    name: "Name",
    description: "Description",
    avatar: "https://i.pravatar.cc/80?img=32",
  },
  {
    quote: "A genuinely glowing review",
    name: "Name",
    description: "Description",
    avatar: "https://i.pravatar.cc/80?img=45",
  },
];

function Testimonials() {
  return (
    <section className="px-6 py-12 lg:px-16 lg:py-20">
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-black">Heading</h2>
      <p className="text-lg text-gray-400 mt-2">
        Subheading to introduce testimonials
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="border border-gray-200 rounded-xl p-6 flex flex-col justify-between transition-transform duration-300 ease-in-out hover:scale-105"
          >
            <p className="text-lg font-medium text-black">&ldquo;{t.quote}&rdquo;</p>
            <div className="flex items-center gap-3 mt-8">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-black">{t.name}</p>
                <p className="text-sm text-gray-400">{t.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

type BodySiteProps = {
  onNavigate: (view: View) => void;
};

export function BodySite({ onNavigate }: BodySiteProps) {
  return (
    <main>
      <Hero onNavigate={onNavigate} />
      <HeroImage />
      <Testimonials />
    </main>
  );
}