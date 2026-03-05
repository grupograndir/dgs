"use client"

import { useParams, useRouter } from "next/navigation"
import { projects } from "@/lib/projects-data"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
    Calendar,
    Users,
    TrendingUp,
    MapPin,
    ShieldCheck,
    ArrowLeft,
    Info,
    Target,
    BarChart3,
    Clock,
    CheckCircle2,
    FileText,
    Image as ImageIcon
} from "lucide-react"
import Image from "next/image"

export default function ProjectPage() {
    const { id } = useParams()
    const router = useRouter()
    const project = projects.find((p) => p.id === id)

    if (!project) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold">Proyecto no encontrado</h1>
                    <Button onClick={() => router.push("/")} className="mt-4">Volver al inicio</Button>
                </div>
            </div>
        )
    }

    const progress = (project.fundedAmount / project.targetAmount) * 100

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50 pt-20 pb-24">
                {/* Hero Section */}
                <div className="relative h-[400px] w-full bg-primary overflow-hidden">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
                    <div className="absolute inset-0 flex items-end">
                        <div className="mx-auto max-w-7xl w-full px-4 pb-12 sm:px-6 lg:px-8">
                            <motion.button
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                onClick={() => router.back()}
                                className="mb-6 flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Volver a Oportunidades
                            </motion.button>
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                                <div>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mb-3 inline-block rounded-full bg-secondary px-4 py-1 text-xs font-bold text-white uppercase tracking-tighter"
                                    >
                                        {project.category}
                                    </motion.div>
                                    <motion.h1
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 }}
                                        className="text-4xl font-black text-white sm:text-5xl lg:text-6xl tracking-tight"
                                    >
                                        {project.title}
                                    </motion.h1>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 }}
                                        className="mt-4 flex items-center gap-2 text-white/90"
                                    >
                                        <MapPin className="h-5 w-5 text-secondary" />
                                        <span className="text-lg font-medium">{project.location}</span>
                                    </motion.div>
                                </div>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
                                >
                                    <div className="text-center">
                                        <p className="text-xs text-white/60 font-bold uppercase tracking-wider">Rentabilidad</p>
                                        <p className="text-3xl font-black text-white">{project.roi}%</p>
                                    </div>
                                    <div className="h-10 w-px bg-white/20" />
                                    <div className="text-center">
                                        <p className="text-xs text-white/60 font-bold uppercase tracking-wider">Plazo</p>
                                        <p className="text-3xl font-black text-white">{project.duration} meses</p>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Grid */}
                <div className="mx-auto max-w-7xl px-4 mt-12 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Overview */}
                            <section className="bg-white rounded-3xl p-8 shadow-sm border border-border">
                                <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                                    <Info className="h-6 w-6 text-secondary" />
                                    Resumen del Proyecto
                                </h2>
                                <p className="text-lg text-muted-foreground leading-relaxed">
                                    {project.description} Este proyecto representa una oportunidad única en el mercado inmobiliario actual. La ubicación estratégica y la calidad constructiva aseguran una revalorización constante y una rentabilidad estable para nuestros inversores.
                                </p>
                            </section>

                            {/* Key Highlights */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {[
                                    { icon: Target, label: "Objetivo", value: `${project.targetAmount.toLocaleString()}€` },
                                    { icon: Users, label: "Inversores", value: project.investors },
                                    { icon: ShieldCheck, label: "Garantía", value: "Hipotecaria" },
                                    { icon: BarChart3, label: "Riesgo", value: "Bajo (A+)" }
                                ].map((item, i) => (
                                    <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-border text-center">
                                        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/5">
                                            <item.icon className="h-5 w-5 text-primary" />
                                        </div>
                                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{item.label}</p>
                                        <p className="mt-1 text-sm font-black text-primary">{item.value}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Gallery & Plans Placeholder */}
                            <section className="bg-white rounded-3xl p-8 shadow-sm border border-border">
                                <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                                    <ImageIcon className="h-6 w-6 text-secondary" />
                                    Galería y Planos
                                </h2>
                                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                    <div className="aspect-video relative rounded-2xl overflow-hidden group border border-border">
                                        <Image
                                            src={parseInt(id as string) % 2 === 0 ? "/images/generic_blueprint_2.png" : "/images/villa_marbella_blueprints.png"}
                                            alt="Plano Técnico"
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                                        <div className="absolute bottom-2 left-2 rounded-lg bg-white/90 backdrop-blur-sm px-2 py-1 text-[10px] font-bold text-primary">
                                            Plano Técnico
                                        </div>
                                    </div>
                                    <div className="aspect-video relative rounded-2xl overflow-hidden border-2 border-dashed border-border flex items-center justify-center bg-gray-50 group hover:bg-gray-100 transition-colors">
                                        <div className="text-center">
                                            <FileText className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                                            <p className="text-xs font-bold text-muted-foreground">Ver Plano Técnico</p>
                                        </div>
                                    </div>
                                    <div className="aspect-video relative rounded-2xl overflow-hidden border-2 border-dashed border-border flex items-center justify-center bg-gray-50 group hover:bg-gray-100 transition-colors">
                                        <div className="text-center">
                                            <ImageIcon className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                                            <p className="text-xs font-bold text-muted-foreground">Ver Interiores</p>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Sidebar - Investment Card */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 bg-white rounded-3xl p-8 shadow-xl shadow-primary/5 border border-border">
                                <h3 className="text-xl font-bold text-primary mb-6">Invertir en este Proyecto</h3>

                                <div className="space-y-6">
                                    {/* Progress Bar */}
                                    <div>
                                        <div className="flex justify-between mb-2 items-end">
                                            <span className="text-2xl font-black text-primary">{project.fundedAmount.toLocaleString()}€</span>
                                            <span className="text-sm font-bold text-muted-foreground">objetivo {project.targetAmount.toLocaleString()}€</span>
                                        </div>
                                        <Progress value={progress} className="h-4 bg-blue-50" />
                                        <p className="mt-4 text-sm font-bold text-secondary">{progress.toFixed(1)}% financiado por {project.investors} inversores</p>
                                    </div>

                                    <div className="pt-6 border-t border-border space-y-4">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-muted-foreground font-medium">Inversión mínima</span>
                                            <span className="text-lg font-bold text-primary">{project.minInvestment}€</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-muted-foreground font-medium">Estado</span>
                                            <span className="flex items-center gap-1.5 text-sm font-bold text-emerald-600">
                                                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                                                Activo
                                            </span>
                                        </div>
                                    </div>

                                    <Button size="lg" className="w-full h-14 rounded-2xl bg-primary text-lg font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
                                        Invertir Ahora
                                    </Button>

                                    <p className="text-[10px] text-center text-muted-foreground leading-relaxed">
                                        Al hacer clic en "Invertir" confirmas que has leído los términos y condiciones.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}
