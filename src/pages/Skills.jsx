import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const skillCategories = [
  {
    title: 'Programming',
    items: ['Python (Pandas, NumPy, Matplotlib, Seaborn)', 'SQL (PostgreSQL, MySQL)', 'R (basic)'],
  },
  {
    title: 'Visualization',
    items: ['Power BI', 'Tableau', 'Plotly', 'Matplotlib/Seaborn'],
  },
  {
    title: 'Spreadsheets',
    items: ['Excel (Advanced – VLOOKUP, XLOOKUP, Power Query, Pivot Tables)', 'Google Sheets'],
  },
  {
    title: 'Tools & Platforms',
    items: ['Git & GitHub', 'Jupyter Notebooks', 'Apache Airflow (basic)', 'Docker (basic)'],
  },
]

export default function Skills() {
  const [active, setActive] = useState(0)

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="text-3xl font-bold text-white">Skills</h2>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        {skillCategories.map((cat, idx) => (
          <button
            key={cat.title}
            onClick={() => setActive(idx)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${
              active === idx
                ? 'bg-cyan-500 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories[active].items.map((skill) => (
            <div
              key={skill}
              className="rounded-lg border border-gray-700 bg-[#1e293b] p-5 text-center text-gray-200 shadow hover:shadow-cyan-500/20"
            >
              {skill}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}