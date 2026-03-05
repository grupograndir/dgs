"use client"

import { motion } from "framer-motion"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

const faqs = [
    {
        question: "¿Cómo elegís las propiedades?",
        answer: "Nuestro equipo de analistas utiliza algoritmos de Big Data y análisis presencial para seleccionar solo proyectos con una rentabilidad superior al 12% y bajo riesgo. Evaluamos más de 100 parámetros por cada inmueble."
    },
    {
        question: "¿De qué va la sesión gratuita?",
        answer: "Es una videollamada de 15 minutos con un experto en inversión de DGS donde analizamos tu perfil, tus objetivos financieros y te explicamos cómo funciona la plataforma sin compromiso."
    },
    {
        question: "¿Cuánto tengo que invertir?",
        answer: "Puedes empezar a invertir desde solo 100€ en proyectos de crowdfunding inmobiliario. No hay un límite máximo, puedes diversificar tu capital en tantos proyectos como desees."
    },
    {
        question: "¿Cuánto cobráis?",
        answer: "Somos totalmente transparentes. Cobramos una comisión de gestión fija (management fee) sobre los beneficios generados y una pequeña tarifa de entrada que se detalla en cada proyecto."
    },
    {
        question: "¿Cuánto tiempo tengo que dedicarle?",
        answer: "Prácticamente cero. DGS es una plataforma 'manos libres'. Nosotros nos encargamos de la búsqueda, compra, reforma, gestión e inquilinos. Tú solo recibes los beneficios mensualmente."
    }
]

export function FAQSection() {
    return (
        <section id="faq" className="bg-[#f8faff] py-24 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl"
                >
                    Resuelve todas tus dudas de las manos de un experto en inmobiliaria
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <Accordion type="single" collapsible className="w-full space-y-4">
                        {faqs.map((faq, i) => (
                            <AccordionItem
                                key={i}
                                value={`item-${i}`}
                                className="rounded-2xl border-none bg-white px-6 shadow-sm shadow-blue-500/5"
                            >
                                <AccordionTrigger className="text-left text-lg font-bold text-primary hover:no-underline py-6">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="pb-6 text-left text-muted-foreground leading-relaxed">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="mt-12 flex flex-col items-center gap-4"
                >
                    <Button size="lg" className="rounded-xl bg-blue-600 px-8 py-7 text-lg font-bold shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all">
                        Reserva tu sesión gratuita
                    </Button>
                    <p className="text-sm text-muted-foreground">Sin ningún compromiso</p>
                </motion.div>
            </div>
        </section>
    )
}
