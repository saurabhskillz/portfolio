import experiencesData from '../data/experiences.json'

export default function Experience() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="text-3xl font-bold text-white">Experience</h2>
      <div className="mt-10 space-y-10">
        {experiencesData.map((exp) => (
          <article key={exp.id} className="relative pl-8 before:absolute before:left-2 before:top-2 before:h-full before:w-0.5 before:bg-gray-600">
            <div className="absolute -left-2 top-1 h-4 w-4 rounded-full border-4 border-cyan-500 bg-[#0f172a]" />
            <h3 className="text-xl font-semibold text-white">{exp.role}</h3>
            <p className="text-sm text-gray-400">{exp.company} • {exp.duration}</p>
            <p className="mt-2 text-gray-300">{exp.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}