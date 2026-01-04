import SectionHeading from '../components/SectionHeading'
import { serviceGrid, serviceStacks } from '../data/content'

function Services() {
  const team = [
    {
      name: "James",
      role: "Manager",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFO9Y1yeQIRjwuxEErMcKelCy5e0TsrmMVoA&s",
    },
    {
      name: "Mira",
      role: "Event Planner",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMLOy8uc2W3nD2zS8kGKGggKN6-7nCSBJ14w&s",
    },
    {
      name: "John",
      role: "Event Designer",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwoBL34V3DOXRTVby10ur6W65zTYeioJ_4mQ&s",
    },
  ];

  return (
    <main className="bg-gradient-to-b from-black to-black/60 py-20">
      <div className="mx-auto max-w-6xl space-y-20 px-6">

        {/* SERVICES SECTION */}
        <SectionHeading label="Services" eyebrow="What We Do" />
        <div className="grid gap-6 md:grid-cols-2">
          {serviceStacks.map((service) => (
            <article
              key={service.title}
              className="rounded-3xl border border-white/5 bg-white/5 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.35)]"
            >
              <h3 className="text-2xl font-semibold">{service.title}</h3>
              <ul className="mt-6 space-y-2 text-sm text-white/80">
                {service.bullets.map((bullet) => (
                  <li key={bullet}>• {bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* EVENT FORMATS */}
        <SectionHeading label="Event Formats" eyebrow="Signature Tracks" />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {serviceGrid.map((service) => (
            <div
              key={service.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center"
            >
              <div
                className="h-40 rounded-2xl border border-white/50"
                style={{
                  backgroundImage: `url(${service.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              <p className="mt-4 text-lg font-semibold">{service.title}</p>
            </div>
          ))}
        </div>

        {/* TEAM SECTION */}
        <SectionHeading label="Servicer" eyebrow="Meet Our Team" />
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white/5 p-5 rounded-3xl shadow-lg text-center border border-white/10"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-80 object-cover rounded-2xl"
              />

              <div className="mt-4">
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-sm text-white/70">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  )
}

export default Services









