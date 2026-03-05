"use client"

import { useState } from "react"
import { projects } from "@/lib/projects-data"
import { GlassCard } from "@/components/ui/glass-card"
import { motion, AnimatePresence } from "framer-motion"

const categories = ["Todos", "Residencial", "Comercial", "Hotelero", "Logístico"] as const

export function OpportunitiesGrid() {
    const [activeFilter, setActiveFilter] = useState<string>("Todos")

    const filteredProjects = activeFilter === "Todos"
        ? projects
        : projects.filter(p => p.category === activeFilter)

    return (
        <section id="oportunidades" className="bg-gray-50 py-24 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-12 text-center"
                >
                    <span className="mb-4 inline-block rounded-full bg-primary/5 px-4 py-1.5 text-sm font-semibold text-primary">
                        Inversiones Activas
                    </span>
                    <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">
                        Oportunidades de Inversión
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Descubre proyectos exclusivos seleccionados por nuestros expertos.
                    </p>
                </motion.div>

                {/* Category Filters */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="mb-10 flex flex-wrap justify-center gap-2"
                >
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveFilter(cat)}
                            className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${activeFilter === cat
                                    ? "bg-primary text-white shadow-md shadow-primary/20"
                                    : "bg-white text-muted-foreground border border-border hover:border-primary/30 hover:text-primary"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Grid with AnimatePresence */}
                <motion.div layout className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                            >
                                <GlassCard project={project} index={index} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Results count */}
                <motion.p
                    layout
                    className="mt-8 text-center text-sm text-muted-foreground"
                >
                    Mostrando {filteredProjects.length} de {projects.length} oportunidades
                </motion.p>
            </div>
        </section>
    )
}
