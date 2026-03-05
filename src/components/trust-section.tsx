"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { Shield, Award, Users, Euro, Building, Star } from "lucide-react"
import NextImage from "next/image"

function AnimatedCounter({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
    const ref = useRef<HTMLSpanElement>(null)
    const isInView = useInView(ref, { once: true })
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (!isInView) return

        let start = 0
        const duration = 2000
        const increment = target / (duration / 16)
        const timer = setInterval(() => {
            start += increment
            if (start >= target) {
                setCount(target)
                clearInterval(timer)
            } else {
                setCount(Math.floor(start))
            }
        }, 16)

        return () => clearInterval(timer)
    }, [isInView, target])

    return (
        <span ref={ref} className="tabular-nums">
            {prefix}{count.toLocaleString("es-ES")}{suffix}
        </span>
    )
}

const stats = [
    { icon: Euro, value: 15200000, prefix: "", suffix: "€", label: "Total Invertido", display: "15.2M" },
    { icon: Users, value: 12400, prefix: "", suffix: "+", label: "Inversores Activos" },
    { icon: Building, value: 87, prefix: "", suffix: "", label: "Proyectos Financiados" },
    { icon: Star, value: 98, prefix: "", suffix: "%", label: "Satisfacción" },
]

const features = [
    {
        icon: Shield,
        title: "Regulado por la CNMV",
        description: "Plataforma autorizada y supervisada por la Comisión Nacional del Mercado de Valores.",
    },
    {
        icon: Award,
        title: "Proyectos Verificados",
        description: "Cada oportunidad pasa por un riguroso proceso de due diligence por expertos independientes.",
    },
]

export function TrustSection() {
    return (
        <section id="confianza" className="relative overflow-hidden bg-primary py-24 px-4 sm:px-6 lg:px-8">
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-[0.03]">
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                    backgroundSize: '40px 40px'
                }} />
            </div>

            {/* Glowing orbs */}
            <motion.div
                animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 right-20 h-64 w-64 rounded-full bg-secondary/20 blur-3xl"
            />
            <motion.div
                animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 left-20 h-48 w-48 rounded-full bg-blue-400/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-16 text-center"
                >
                    <span className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white/80 backdrop-blur-sm">
                        Confianza y Seguridad
                    </span>
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Miles de Inversores Confían en Nosotros
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
                        Transparencia, seguridad y resultados verificados. Así construimos la confianza de nuestra comunidad.
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <div className="mb-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            className="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/20"
                        >
                            <stat.icon className="mb-3 h-6 w-6 text-blue-300 transition-transform duration-300 group-hover:scale-110" />
                            <span className="text-3xl font-bold text-white sm:text-4xl">
                                {stat.display ? (
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: true }}
                                    >
                                        {stat.display}€
                                    </motion.span>
                                ) : (
                                    <AnimatedCounter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                                )}
                            </span>
                            <span className="mt-1 text-sm text-white/50 font-medium">{stat.label}</span>
                        </motion.div>
                    ))}
                </div>

                {/* Trust Features */}
                <div className="grid gap-6 sm:grid-cols-2 mb-24">
                    {features.map((feature, i) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                        >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/20">
                                <feature.icon className="h-6 w-6 text-blue-300" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                                <p className="mt-1 text-sm text-white/60 leading-relaxed">{feature.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Testimonials (Prophero style) */}
                <div className="pt-8 border-t border-white/10">
                    <div className="text-center mb-12">
                        <h3 className="text-4xl font-black text-white mb-6 tracking-tight">+10.000 inversores felices</h3>
                        <div className="flex justify-center gap-4 flex-wrap">
                            <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl">
                                <div className="h-10 w-10 relative">
                                    <NextImage src="https://www.vectorlogo.zone/logos/trustpilot/trustpilot-icon.svg" alt="Trustpilot" fill className="object-contain" />
                                </div>
                                <div className="text-left">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase">Trustpilot</p>
                                    <div className="flex text-emerald-500 items-center">
                                        {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-current" />)}
                                    </div>
                                    <p className="text-[10px] font-medium text-gray-500">Reseñas verificadas</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl">
                                <div className="h-10 w-10 relative">
                                    <NextImage src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" fill className="object-contain" />
                                </div>
                                <div className="text-left">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase">Google</p>
                                    <div className="flex text-amber-400 items-center">
                                        {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-current" />)}
                                    </div>
                                    <p className="text-[10px] font-medium text-gray-500">Reseñas verificadas</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            { name: "Borja Trénor", text: "Te presentan al equipo que te asistirá durante el viaje de inmediato, y desde ese momento no tienes que preocuparte por nada.", source: "Trustpilot" },
                            { name: "Juan Pérsico", text: "Estoy muy satisfecho con el servicio prestado. Muy personalizado y apuntado a resultado. Un equipo multifacético.", source: "Google" },
                            { name: "Niki Ramírez", text: "Muchas gracias por la experiencia, ha sido muy buena, me habéis ayudado en todos los aspectos de la búsqueda.", source: "Google" }
                        ].map((review, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="rounded-2xl bg-slate-100/10 p-6 backdrop-blur-sm border border-white/5 hover:border-white/20 transition-all group"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="h-10 w-10 rounded-full bg-blue-400/20" />
                                    <div>
                                        <p className="text-sm font-bold text-white">{review.name}</p>
                                        <p className="text-[10px] text-white/50">Verificada por {review.source}</p>
                                    </div>
                                </div>
                                <div className="flex text-amber-400 mb-3">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-current" />)}
                                </div>
                                <p className="text-sm text-white/80 leading-relaxed italic group-hover:text-white transition-colors">
                                    "{review.text}"
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
