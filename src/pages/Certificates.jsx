import certificatesData from '../data/certificates.json'

export default function Certificates() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-3xl font-bold text-white">Certificates</h2>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {certificatesData.map((c) => (
          <div key={c.id} className="rounded-xl border border-gray-700 bg-[#1e293b] p-5 shadow hover:shadow-cyan-500/20">
            <h3 className="text-lg font-semibold text-white">{c.title}</h3>
            <p className="mt-1 text-sm text-gray-400">{c.issuer} • {c.date}</p>
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-cyan-400 hover:underline"
            >
              View Credential →
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}