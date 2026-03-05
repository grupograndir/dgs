"use client"

import { motion } from "framer-motion"
const comparison = {
    solo: [
        "Invertir solo es arriesgado y lento",
        "Gestión de reformas y amueblado pesada",
        "Búsqueda de inquilinos compleja",
        "Ingresos irregulares y estrés",
        "Muchas horas de dedicación",
        "Proceso lento y burocrático",
    ],
    dgs: [
        "Propiedades analizadas con expertos",
        "Nos encargamos de todo (Llave en mano)",
        "Gestión integral de inquilinos",
        "Ingresos pasivos recurrentes",
        "Ahorras cientos de horas al año",
        "Proceso 100% online y transparente",
    ]
}

export function HowItWorks() {
    return (
        <section id="como-funciona" className="relative overflow-hidden bg-white py-24 px-4 sm:px-6 lg:px-8">
            {/* Decorative background */}
            <div className="absolute top-0 left-0 h-full w-full opacity-[0.03] pointer-events-none">
                <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, #0B2C5C 1px, transparent 0)`, backgroundSize: '32px 32px' }} />
            </div>

            <div className="relative mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-16 text-center"
                >
                    <span className="mb-4 inline-block rounded-full bg-primary/5 px-4 py-1.5 text-sm font-semibold text-primary uppercase tracking-wider">
                        Tu socio estratégico
                    </span>
                    <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">
                        Deja la inversión en manos de expertos
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                        Comparamos la experiencia de invertir por tu cuenta frente a la seguridad y comodidad de hacerlo con DGS.
                    </p>
                </motion.div>

                <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                    {/* Por tu cuenta */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="rounded-3xl border border-border bg-gray-50/50 p-8 sm:p-12"
                    >
                        <h3 className="mb-8 text-2xl font-bold text-gray-400">Por tu cuenta</h3>
                        <ul className="space-y-6">
                            {comparison.solo.map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-gray-500">
                                    <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gray-300 text-[10px] font-bold">✕</div>
                                    <span className="text-base">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Con DGS */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative rounded-3xl bg-primary p-8 sm:p-12 shadow-2xl shadow-primary/20"
                    >
                        {/* Glow effect */}
                        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-secondary/50 to-cyan-500/50 blur opacity-30"></div>

                        <div className="relative">
                            <h3 className="mb-8 text-2xl font-bold text-white">Con DGS</h3>
                            <ul className="space-y-6">
                                {comparison.dgs.map((item, i) => (
                                    <li key={i} className="flex items-start gap-4 text-white">
                                        <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-white">
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-lg font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-10">
                                <div className="inline-block rounded-xl bg-white/10 px-6 py-4 backdrop-blur-sm border border-white/10">
                                    <p className="text-sm text-blue-200">Resultados promedios de nuestros inversores:</p>
                                    <p className="text-2xl font-bold text-white">+14.2% Rentabilidad Anual</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
