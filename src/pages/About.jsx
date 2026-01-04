import SectionHeading from '../components/SectionHeading'
import { ecosystem, eventLegacy } from '../data/content'

function About() {
  return (
    <main className= " bg-bg-slate-200 mx-auto max-w-6xl space-y-16 mt-28 ">
      <SectionHeading label="About Us" eyebrow="Who We Are" />
      <div className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="space-y-6 rounded-3xl border border-white/5 bg-gradient-to-br  to-white/0 p-8">
          <p className="text-lg text-white/80">
            AaRaN Events delivers creative, well-planned, and memorable
            experiences. We focus on every detail to make your moments smooth,
            beautiful, and impactful. From corporate programs to grand
            celebrations, our mission is simple: craft events that speak,
            connect, and stay forever.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {['Agile Pods', 'Pro-active Team', 'Plan-Do-Act', 'Result Driven'].map(
              (item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 text-center text-sm font-semibold uppercase tracking-widest text-white/80"
                >
                  {item}
                </div>
              ),
            )}
          </div>
        </div>
        <div className="space-y-6 rounded-3xl border border-white/5 bg-white/5 p-8 text-white/80">
          <p className="text-sm uppercase tracking-[0.4em] text-accent">
            Why AaRaN
          </p>
          <ul className="space-y-3 text-sm leading-relaxed">
            <li>• Smart Planning: Seamless, end-to-end event management.</li>
            <li>• Team Building: Experiences that strengthen bonding.</li>
            <li>• Brand Alignment: Concepts shaped around your vision.</li>
            <li>• Cultural Blend: Modern + traditional ideas combined.</li>
            <li>• Reliable Delivery: 250+ curated events with perfection.</li>
            <li>• High Engagement: Boost morale and business impact.</li>
          </ul>
        </div>
      </div>

      <SectionHeading label="Our Event Legacy" eyebrow="Trusted Formats" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {eventLegacy.map((event) => (
          <article
            key={event.title}
            className="rounded-3xl border border-white/10  shadow-xl"
          >
            <div
              className="h-48 rounded-3xl rounded-b-none"
              style={{
                backgroundImage: `url(${event.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div className="space-y-2 px-6 py-5">
              <p className="text-xl font-semibold">{event.title}</p>
              <p className="text-sm text-white/70">{event.date}</p>
            </div>
          </article>
        ))}
      </div>

      <SectionHeading label="Event Ecosystem" eyebrow="Trusted Partners" />
      <div className="flex flex-wrap justify-center gap-4">
        {ecosystem.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-white/80"
          >
            {item}
          </span>
        ))}
      </div>
    </main>
  )
}

export default About














