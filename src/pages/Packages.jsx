import SectionHeading from '../components/SectionHeading'
import { packages } from '../data/content'

function Packages() {
  return (
    <main className="mx-auto max-w-6xl space-y-12 px-6 py-16">
      <SectionHeading label="Packages" eyebrow="Curated Experiences" />
      <p className="text-center text-white/70 max-w-3xl mx-auto">
        Pick from pre-curated journeys or use them as a starting point for a
        fully bespoke celebration. Every package includes production pods,
        on-ground command centres, and concierge guest management.
      </p>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {packages.map((pkg) => (
          <article
            key={pkg.name}
            className="rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-white/10 to-black/40 p-8"
          >
            <div
              className="h-48 rounded-2xl border border-white/10"
              style={{
                backgroundImage: `url(${
                  pkg.image ||
                  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d"})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />

            <div className="mt-6 space-y-3">
              <p className="text-sm uppercase tracking-[0.4em] text-accent">
                {pkg.price}
              </p>
              <h3 className="text-2xl font-semibold">{pkg.name}</h3>
              <p className="text-sm text-white/70">{pkg.description}</p>

              <ul className="mt-4 space-y-2 text-sm text-white/80">
                {pkg.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>

              <button className="primary-btn w-full">Request Deck</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}

export default Packages








