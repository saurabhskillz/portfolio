import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold leading-tight text-white md:text-6xl"
      >
        Turning Data into <span className="text-cyan-400">Insights</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-4 max-w-2xl text-lg text-gray-300"
      >
        Data analyst specializing in Python (Pandas, NumPy, Matplotlib, Seaborn), Power BI,
        Tableau, Excel, and SQL. I build clear dashboards, automate workflows, and deliver
        data‑driven stories that drive decisions.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-8 flex flex-wrap justify-center gap-4"
      >
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-cyan-600"
        >
          View Projects <ArrowRight size={18} />
        </Link>
        <a
          href="/assets/files/cv_pdf/Niladri_Chatterjee(CV).pdf"
          download
          className="inline-flex items-center gap-2 rounded-full border border-gray-600 px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
        >
          Download CV <Download size={18} />
        </a>
      </motion.div>
    </section>
  )
}