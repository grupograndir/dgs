"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function CTASection() {
    return (
        <section className="relative overflow-hidden bg-gray-50 py-24 px-4 sm:px-6 lg:px-8">
            <div className="relative mx-auto max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-secondary p-12 text-center shadow-2xl shadow-primary/30 sm:p-16"
                >
                    {/* Animated decorative elements */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute -top-12 -right-12 h-40 w-40 rounded-full border border-white/10"
                    />
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full border border-white/5"
                    />
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-white/5 blur-3xl"
                    />

                    <div className="relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm"
                        >
                            <Sparkles className="h-4 w-4" />
                            Únete hoy y empieza a invertir
                        </motion.div>

                        <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                            Tu Futuro Financiero <br />
                            <span className="bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent">
                                Empieza Aquí
                            </span>
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
                            Regístrate en menos de 2 minutos y accede a oportunidades de inversión inmobiliaria exclusivas con rentabilidades superiores al mercado.
                        </p>

                        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
                            <Button
                                size="lg"
                                className="h-13 rounded-full bg-white px-8 text-primary font-semibold shadow-xl hover:bg-white/90 hover:shadow-2xl transition-all duration-300"
                            >
                                Crear Cuenta Gratis <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <span className="text-sm text-white/50">Sin tarjeta · Sin compromisos</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
