"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Menu, X, Building2 } from "lucide-react"
import Image from "next/image"

const navLinks = [
    { label: "Inicio", href: "#inicio" },
    { label: "Oportunidades", href: "#oportunidades" },
    { label: "Cómo Funciona", href: "#como-funciona" },
    { label: "Confianza", href: "#confianza" },
]

export function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 50)
        window.addEventListener("scroll", handler)
        return () => window.removeEventListener("scroll", handler)
    }, [])

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? "bg-white/80 shadow-lg shadow-primary/5 backdrop-blur-xl border-b border-border"
                : "bg-transparent"
                }`}
        >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <a href="#inicio" className="flex items-center gap-2 group">
                    <div className="relative h-10 w-10 transition-transform duration-300 group-hover:scale-110">
                        <Image
                            src="/dgs_logo.png"
                            alt="DGS Logo"
                            fill
                            className="object-contain"
                        />
                    </div>
                    <span className="text-2xl font-black tracking-tighter text-primary">
                        DGS
                    </span>
                </a>

                {/* Desktop Nav */}
                <nav className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="relative text-sm font-medium text-foreground/70 transition-colors hover:text-primary group"
                        >
                            {link.label}
                            <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-secondary transition-all duration-300 group-hover:w-full" />
                        </a>
                    ))}
                </nav>

                {/* CTA */}
                <div className="hidden items-center gap-3 md:flex">
                    <Button variant="ghost" className="text-sm font-medium text-foreground/70 hover:text-primary">
                        Iniciar Sesión
                    </Button>
                    <Button className="rounded-full bg-primary px-6 text-sm shadow-lg shadow-primary/20 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300">
                        Registrarse
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 text-primary"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-white/95 backdrop-blur-xl border-b border-border md:hidden overflow-hidden"
                    >
                        <div className="flex flex-col gap-2 px-4 py-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="rounded-lg px-4 py-2.5 text-sm font-medium text-foreground/70 transition-colors hover:bg-primary/5 hover:text-primary"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
                                <Button variant="ghost" className="justify-start text-sm">Iniciar Sesión</Button>
                                <Button className="rounded-full bg-primary text-sm">Registrarse</Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    )
}
