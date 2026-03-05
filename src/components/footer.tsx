"use client"

import { Building2 } from "lucide-react"
import Image from "next/image"

const footerLinks = {
    Plataforma: [
        { label: "Oportunidades", href: "#oportunidades" },
        { label: "Cómo Funciona", href: "#como-funciona" },
        { label: "Rentabilidad", href: "#" },
        { label: "Blog", href: "#" },
    ],
    Legal: [
        { label: "Términos y Condiciones", href: "#" },
        { label: "Política de Privacidad", href: "#" },
        { label: "Cookies", href: "#" },
        { label: "Aviso Legal", href: "#" },
    ],
    Soporte: [
        { label: "Centro de Ayuda", href: "#" },
        { label: "Contacto", href: "#" },
        { label: "FAQ", href: "#" },
        { label: "Prensa", href: "#" },
    ],
}

export function Footer() {
    return (
        <footer className="bg-primary border-t border-white/10">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <a href="#inicio" className="flex items-center gap-2 mb-4">
                            <div className="relative h-10 w-10">
                                <Image
                                    src="/dgs_logo.png"
                                    alt="DGS Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="text-2xl font-black tracking-tighter text-white">
                                DGS
                            </span>
                        </a>
                        <p className="text-sm text-white/50 leading-relaxed max-w-xs">
                            La plataforma líder en inversión inmobiliaria colectiva en España. Regulada por la CNMV.
                        </p>
                        <div className="mt-6 flex gap-3">
                            {["X", "in", "ig"].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-xs font-bold text-white/50 transition-all duration-300 hover:bg-white/10 hover:text-white hover:border-white/20"
                                >
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link Columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/70">
                                {category}
                            </h3>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-sm text-white/40 transition-colors duration-300 hover:text-white/80"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
                    <p className="text-xs text-white/30">
                        © 2026 DGS. Todos los derechos reservados. Plataforma autorizada por la CNMV.
                    </p>
                    <p className="text-xs text-white/20">
                        Invertir implica riesgos. Rentabilidades pasadas no garantizan resultados futuros.
                    </p>
                </div>
            </div>
        </footer>
    )
}
