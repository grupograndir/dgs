"use client"

import { Project } from "@/lib/projects-data"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { MapPin, Users, TrendingUp, Clock } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface GlassCardProps {
    project: Project
    index: number
}

export function GlassCard({ project, index }: GlassCardProps) {
    const percentFunded = Math.min(100, Math.round((project.fundedAmount / project.targetAmount) * 100))

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -8 }}
            className="h-full"
        >
            <Card className="flex h-full flex-col overflow-hidden border-border bg-white shadow-md transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 rounded-[2rem]">
                <div className="relative h-48 w-full overflow-hidden">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 right-3">
                        <Badge
                            variant={project.status === "En Financiación" ? "default" : project.status === "Finalizado" ? "secondary" : "outline"}
                            className="backdrop-blur-md"
                        >
                            {project.status}
                        </Badge>
                    </div>
                    <div className="absolute top-3 left-3">
                        <Badge variant="outline" className="bg-white/80 backdrop-blur-md text-primary border-none">
                            {project.category}
                        </Badge>
                    </div>
                </div>

                <CardHeader className="pb-2 pt-4">
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="line-clamp-1 text-lg font-bold text-primary">{project.title}</h3>
                            <div className="mt-1 flex items-center text-sm text-muted-foreground">
                                <MapPin className="mr-1 h-3 w-3" />
                                {project.location}
                            </div>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="pb-2 flex-grow">
                    <p className="line-clamp-2 text-sm text-muted-foreground mb-4">
                        {project.description}
                    </p>

                    <div className="space-y-3">
                        <div className="flex justify-between text-sm font-medium">
                            <span className="text-secondary font-bold">{percentFunded}% financiado</span>
                            <span className="text-muted-foreground">{project.fundedAmount.toLocaleString('es-ES')} € de {project.targetAmount.toLocaleString('es-ES')} €</span>
                        </div>
                        <Progress value={percentFunded} className="h-2 bg-blue-50" />
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-4 rounded-xl bg-gray-50/50 p-3">
                        <div>
                            <div className="flex items-center text-[10px] uppercase font-bold text-muted-foreground">
                                <TrendingUp className="mr-1 h-3 w-3 text-secondary" />
                                Rentabilidad
                            </div>
                            <p className="font-bold text-primary">{project.roi}%</p>
                        </div>
                        <div>
                            <div className="flex items-center text-[10px] uppercase font-bold text-muted-foreground">
                                <Clock className="mr-1 h-3 w-3 text-secondary" />
                                Plazo
                            </div>
                            <p className="font-bold text-primary">{project.duration} meses</p>
                        </div>
                        <div>
                            <div className="flex items-center text-[10px] uppercase font-bold text-muted-foreground">
                                <Users className="mr-1 h-3 w-3 text-secondary" />
                                Inversores
                            </div>
                            <p className="font-bold text-primary">{project.investors}</p>
                        </div>
                        <div>
                            <div className="flex items-center text-[10px] uppercase font-bold text-muted-foreground">
                                Mínimo
                            </div>
                            <p className="font-bold text-primary">{project.minInvestment} €</p>
                        </div>
                    </div>
                </CardContent>

                <CardFooter className="pt-2 pb-6">
                    <Link href={`/proyectos/${project.id}`} className="w-full">
                        <Button className="w-full rounded-xl bg-primary py-6 font-bold shadow-lg shadow-primary/10 hover:bg-primary/90 hover:scale-[1.02] transition-all">
                            Ver Proyecto
                        </Button>
                    </Link>
                </CardFooter>
            </Card>
        </motion.div>
    )
}
