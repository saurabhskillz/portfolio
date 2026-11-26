import projectsData from '../data/projects.json'

export default function Projects() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-3xl font-bold text-white">Projects</h2>
      <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projectsData.map((p) => (
          <article
            key={p.id}
            className="group rounded-xl border border-gray-700 bg-[#1e293b] overflow-hidden shadow hover:shadow-cyan-500/20 transition"
          >
            <img src={p.image} alt={p.title} className="h-48 w-full object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-400">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-full bg-cyan-900/30 px-3 py-1 text-xs text-cyan-300">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block text-sm font-medium text-cyan-400 hover:underline"
              >
                View Project →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}