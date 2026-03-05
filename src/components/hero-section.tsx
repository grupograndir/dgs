"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
    return (
        <section
            id="inicio"
            className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pt-20 text-center bg-background"
        >
            {/* Animated gradient blobs */}
            <motion.div
                animate={{
                    x: [0, 40, -20, 0],
                    y: [0, -30, 20, 0],
                    scale: [1, 1.1, 0.9, 1],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-blue-100/50 blur-3xl"
            />
            <motion.div
                animate={{
                    x: [0, -30, 40, 0],
                    y: [0, 40, -20, 0],
                    scale: [1, 0.9, 1.15, 1],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-violet-100/40 blur-3xl"
            />
            <motion.div
                animate={{
                    x: [0, 20, -30, 0],
                    y: [0, -20, 30, 0],
                }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/3 right-1/3 h-[300px] w-[300px] rounded-full bg-cyan-100/30 blur-3xl"
            />

            {/* Floating mini shapes */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        y: [0, -30 - i * 5, 0],
                        x: [0, (i % 2 === 0 ? 10 : -10) * (i + 1), 0],
                        rotate: [0, 180, 360],
                        opacity: [0.15, 0.3, 0.15],
                    }}
                    transition={{
                        duration: 8 + i * 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.5,
                    }}
                    className="absolute rounded-full border border-primary/10 bg-primary/5"
                    style={{
                        width: 8 + i * 6,
                        height: 8 + i * 6,
                        top: `${15 + i * 12}%`,
                        left: `${10 + i * 15}%`,
                    }}
                />
            ))}

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="z-10 flex max-w-4xl flex-col items-center gap-6"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 backdrop-blur-md"
                >
                    <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-sm font-semibold text-transparent">
                        ✦ El Futuro de la Inversión Inmobiliaria
                    </span>
                </motion.div>

                <h1 className="text-5xl font-extrabold tracking-tight text-primary sm:text-7xl md:text-8xl">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="block"
                    >
                        Invierte en
                    </motion.span>
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="block bg-gradient-to-br from-secondary via-blue-500 to-cyan-400 bg-clip-text text-transparent"
                    >
                        Inmuebles Premium
                    </motion.span>
                </h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                    className="max-w-2xl text-lg text-muted-foreground md:text-xl font-medium"
                >
                    Accede a proyectos inmobiliarios exclusivos desde solo 100€. Rentabilidades superiores al mercado, gestionadas por expertos y reguladas por la CNMV.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.5 }}
                    className="flex flex-col gap-4 sm:flex-row sm:gap-6 mt-4"
                >
                    <Button
                        size="lg"
                        className="h-13 rounded-full bg-primary px-8 text-primary-foreground shadow-xl shadow-primary/20 hover:bg-primary/90 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 group"
                    >
                        Comenzar a Invertir
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        className="h-13 rounded-full border-primary/20 bg-white/50 text-primary backdrop-blur-sm hover:bg-primary/5 transition-all duration-300 group"
                    >
                        <Play className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                        Ver Vídeo
                    </Button>
                </motion.div>

                {/* Stats Glass Card */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 1.1, duration: 0.7 }}
                    className="mt-14 grid w-full max-w-3xl grid-cols-1 gap-4 rounded-2xl border border-border bg-white/70 p-8 backdrop-blur-lg shadow-xl shadow-primary/5 sm:grid-cols-3"
                >
                    <div className="flex flex-col items-center group">
                        <span className="text-3xl font-bold text-primary transition-transform duration-300 group-hover:scale-110">15.2M€</span>
                        <span className="text-sm text-muted-foreground font-medium">Total Financiado</span>
                    </div>
                    <div className="flex flex-col items-center border-t border-border pt-4 sm:border-l sm:border-t-0 sm:pt-0 sm:pl-4 group">
                        <span className="text-3xl font-bold text-primary transition-transform duration-300 group-hover:scale-110">12.4K+</span>
                        <span className="text-sm text-muted-foreground font-medium">Inversores Activos</span>
                    </div>
                    <div className="flex flex-col items-center border-t border-border pt-4 sm:border-l sm:border-t-0 sm:pt-0 sm:pl-4 group">
                        <span className="text-3xl font-bold text-primary transition-transform duration-300 group-hover:scale-110">14.2%</span>
                        <span className="text-sm text-muted-foreground font-medium">Rentabilidad Media</span>
                    </div>
                </motion.div>
            </motion.div>

        </section>
    )
}
