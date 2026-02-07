const highlights = [
  {
    title: "Chef's Tasting",
    description:
      "Seven courses inspired by the coast, finished tableside with seasonal aromatics.",
  },
  {
    title: "Wine Atelier",
    description:
      "A private cellar pairing rare Bordeaux with crafted non-alcoholic elixirs.",
  },
  {
    title: "Garden Omakase",
    description:
      "A curated exploration of heirloom produce, foraged herbs, and artisan cheeses.",
  },
];

const experiences = [
  {
    label: "Private Dining",
    detail: "Up to 14 guests in the Étoile Salon with a bespoke menu and sommelier."
  },
  {
    label: "Chef's Counter",
    detail: "Front-row seats to the flame, plating, and culinary storytelling."
  },
  {
    label: "Sunday Brunch",
    detail: "Champagne, live piano, and a pastry atelier open from 10am."
  },
];

const testimonials = [
  {
    quote:
      "Every course felt like a performance. The service was intimate, precise, and warm.",
    name: "Ariana V.",
  },
  {
    quote:
      "Maison Étoile redefines luxury dining. The sommelier's pairing was unforgettable.",
    name: "Malik R.",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-night text-linen">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(233,184,114,0.18),_transparent_55%)]" />
        <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-8">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-full border border-ember/60" />
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-ember">Maison</p>
              <p className="font-display text-lg">Étoile</p>
            </div>
          </div>
          <nav className="hidden items-center gap-10 text-sm uppercase tracking-[0.3em] text-linen/70 md:flex">
            <a className="transition hover:text-ember" href="#menu">Menu</a>
            <a className="transition hover:text-ember" href="#experience">Experience</a>
            <a className="transition hover:text-ember" href="#events">Private Dining</a>
          </nav>
          <button className="rounded-full border border-ember/70 px-5 py-2 text-xs uppercase tracking-[0.35em] text-ember transition hover:bg-ember hover:text-night">
            Reserve
          </button>
        </div>
      </header>

      <main>
        <section className="relative px-6 pb-24 pt-12">
          <div className="absolute right-0 top-0 hidden h-64 w-64 translate-x-24 rounded-full bg-ember/20 blur-3xl lg:block" />
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.4em] text-ember/80">
                Paris • New York • Kyoto
              </p>
              <h1 className="font-display text-4xl leading-tight md:text-6xl">
                A luminous dining atelier where every course is a masterpiece.
              </h1>
              <p className="text-lg text-linen/70">
                Maison Étoile pairs Michelin-caliber technique with intimate hospitality. Discover
                tasting journeys crafted for the season, the moment, and you.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button className="rounded-full bg-ember px-6 py-3 text-sm uppercase tracking-[0.3em] text-night shadow-glow transition hover:translate-y-[-2px]">
                  Book a table
                </button>
                <button className="rounded-full border border-linen/40 px-6 py-3 text-sm uppercase tracking-[0.3em] text-linen transition hover:border-ember hover:text-ember">
                  Explore menu
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-6 text-sm text-linen/60">
                <div>
                  <p className="font-display text-2xl text-ember">12</p>
                  <p className="uppercase tracking-[0.2em]">Courses nightly</p>
                </div>
                <div>
                  <p className="font-display text-2xl text-ember">4</p>
                  <p className="uppercase tracking-[0.2em]">Tasting rooms</p>
                </div>
                <div>
                  <p className="font-display text-2xl text-ember">250+</p>
                  <p className="uppercase tracking-[0.2em]">Wine labels</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-6 top-10 h-48 w-48 rounded-full border border-ember/40" />
              <div className="relative rounded-3xl border border-ember/30 bg-gradient-to-b from-linen/10 to-night/80 p-8">
                <p className="text-xs uppercase tracking-[0.4em] text-ember">Tonight's highlight</p>
                <h2 className="mt-4 font-display text-3xl">Truffle Ember Risotto</h2>
                <p className="mt-4 text-sm text-linen/70">
                  Slow-stirred carnaroli rice with white truffle, aged pecorino, and charred shallot
                  broth.
                </p>
                <div className="mt-6 rounded-2xl border border-ember/30 bg-night/70 px-6 py-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-ember/70">Pairing</p>
                  <p className="mt-2 text-sm text-linen/70">
                    2019 Meursault • notes of hazelnut, citrus blossom, and buttered brioche.
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.3em] text-linen/60">Limited seats</p>
                  <button className="text-xs uppercase tracking-[0.3em] text-ember">Reserve now</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="bg-linen/5 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-ember/80">Signature menu</p>
                <h2 className="font-display text-3xl md:text-4xl">Crafted for indulgent evenings</h2>
              </div>
              <p className="max-w-md text-sm text-linen/60">
                Each tasting is curated by our culinary atelier, blending heritage techniques with
                global inspirations.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {highlights.map((item) => (
                <article
                  key={item.title}
                  className="rounded-3xl border border-ember/20 bg-night/70 p-8 transition hover:border-ember/60"
                >
                  <h3 className="font-display text-2xl text-ember">{item.title}</h3>
                  <p className="mt-4 text-sm text-linen/70">{item.description}</p>
                  <p className="mt-6 text-xs uppercase tracking-[0.3em] text-linen/60">
                    Seasonally available
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-3xl border border-ember/20 bg-gradient-to-b from-ember/10 to-transparent p-8">
                <p className="text-xs uppercase tracking-[0.4em] text-ember/80">The atelier</p>
                <h2 className="mt-4 font-display text-3xl">An immersive, sensory narrative.</h2>
                <p className="mt-4 text-sm text-linen/70">
                  Our open kitchen, curated soundtrack, and candlelit salons are designed to feel
                  like a private gallery. Every detail is intentional.
                </p>
                <div className="mt-8 space-y-6">
                  {experiences.map((item) => (
                    <div key={item.label} className="border-l border-ember/40 pl-4">
                      <p className="text-sm uppercase tracking-[0.3em] text-ember">{item.label}</p>
                      <p className="mt-2 text-sm text-linen/70">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <div className="rounded-3xl border border-ember/20 bg-night/70 p-8">
                  <p className="text-xs uppercase tracking-[0.4em] text-ember/80">Meet the chef</p>
                  <h3 className="mt-4 font-display text-3xl">Lucien Marais</h3>
                  <p className="mt-4 text-sm text-linen/70">
                    A two-star Michelin virtuoso, Chef Lucien blends French discipline with coastal
                    Japanese nuance. His menu celebrates flavor, balance, and craft.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-6 text-xs uppercase tracking-[0.3em] text-linen/60">
                    <span>Maison Étoile Paris</span>
                    <span>Atelier Étoile NYC</span>
                    <span>Kyoto Residency</span>
                  </div>
                </div>
                <div className="rounded-3xl border border-ember/20 bg-linen/10 p-8 text-night">
                  <p className="text-xs uppercase tracking-[0.4em] text-bronze">Signature ritual</p>
                  <h3 className="mt-4 font-display text-3xl">The Ember Finale</h3>
                  <p className="mt-4 text-sm text-night/70">
                    A tableside dessert ritual finished with smoked cacao and house-made vanilla
                    orchid cream.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="events" className="bg-linen/5 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-ember/80">Private dining</p>
                <h2 className="font-display text-3xl md:text-4xl">Reserve the Étoile Salon</h2>
              </div>
              <button className="rounded-full border border-ember/70 px-6 py-3 text-xs uppercase tracking-[0.3em] text-ember transition hover:bg-ember hover:text-night">
                Inquire
              </button>
            </div>
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-ember/20 bg-night/70 p-8">
                <p className="text-xs uppercase tracking-[0.4em] text-ember/80">Events</p>
                <p className="mt-4 text-sm text-linen/70">
                  From couture brand collaborations to milestone celebrations, our team designs
                  immersive evenings with curated entertainment and menu personalization.
                </p>
                <div className="mt-6 grid gap-4 text-sm text-linen/70">
                  <div className="flex items-center justify-between border-b border-ember/10 pb-3">
                    <span>Chef's table buyout</span>
                    <span className="text-ember">From $4,500</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-ember/10 pb-3">
                    <span>Salon dinner</span>
                    <span className="text-ember">From $2,800</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Branded soirée</span>
                    <span className="text-ember">Custom quote</span>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-ember/20 bg-gradient-to-br from-night via-night/80 to-ember/10 p-8">
                <p className="text-xs uppercase tracking-[0.4em] text-ember/80">Guest stories</p>
                <div className="mt-6 space-y-6">
                  {testimonials.map((item) => (
                    <div key={item.name} className="rounded-2xl border border-ember/20 p-6">
                      <p className="text-sm text-linen/80">“{item.quote}”</p>
                      <p className="mt-4 text-xs uppercase tracking-[0.3em] text-ember">
                        {item.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="rounded-3xl border border-ember/20 bg-gradient-to-r from-ember/20 via-night to-night p-10 md:p-16">
              <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-ember/80">Reservations</p>
                  <h2 className="mt-4 font-display text-3xl md:text-4xl">
                    Begin your Maison Étoile journey.
                  </h2>
                  <p className="mt-4 text-sm text-linen/70">
                    Open nightly from 5pm. Reservations released 30 days in advance. For private
                    events, connect with our concierge.
                  </p>
                </div>
                <div className="rounded-2xl border border-ember/30 bg-night/70 p-6">
                  <div className="space-y-4 text-sm text-linen/70">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-ember">Contact</p>
                      <p className="mt-2">reservations@maisonetoile.com</p>
                      <p>+1 (212) 555-0148</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-ember">Address</p>
                      <p className="mt-2">112 Rue Lumière, 5th Floor</p>
                      <p>New York, NY 10013</p>
                    </div>
                    <button className="w-full rounded-full bg-ember py-3 text-xs uppercase tracking-[0.3em] text-night">
                      Notify me
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ember/10 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-xs uppercase tracking-[0.3em] text-linen/50 md:flex-row">
          <p>© 2024 Maison Étoile</p>
          <p>Dress code: Elegant evening</p>
          <p>Follow @maisonetoile</p>
        </div>
      </footer>
    </div>
  );
}
