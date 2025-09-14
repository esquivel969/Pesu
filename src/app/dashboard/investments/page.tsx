
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart, LineChart, PieChart, TrendingUp, Zap, Leaf } from 'lucide-react';
import Image from 'next/image';
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart as RechartsBarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
} from 'recharts';

const growthData = [
  { name: 'Inicio', valor: 50000 },
  { name: 'Año 1', valor: 65000 },
  { name: 'Año 2', valor: 85000 },
  { name: 'Año 3', valor: 110000 },
  { name: 'Año 4', valor: 145000 },
  { name: 'Año 5', valor: 190000 },
];

const techPerformanceData = [
    { name: 'Ene', rendimiento: 5 }, { name: 'Feb', rendimiento: 7 },
    { name: 'Mar', rendimiento: 4 }, { name: 'Abr', rendimiento: 8 },
    { name: 'May', rendimiento: 6 }, { name: 'Jun', rendimiento: 9 },
]
const stablePerformanceData = [
    { name: 'Ene', rendimiento: 2 }, { name: 'Feb', rendimiento: 2.5 },
    { name: 'Mar', rendimiento: 2.2 }, { name: 'Abr', rendimiento: 3 },
    { name: 'May', rendimiento: 2.8 }, { name: 'Jun', rendimiento: 3.1 },
]
const greenPerformanceData = [
    { name: 'Ene', rendimiento: 4 }, { name: 'Feb', rendimiento: 3 },
    { name: 'Mar', rendimiento: 5 }, { name: 'Abr', rendimiento: 6 },
    { name: 'May', rendimiento: 5.5 }, { name: 'Jun', rendimiento: 7 },
]

const formatYAxis = (tick: number) => {
  if (tick >= 1000) {
    return `$${(tick / 1000).toLocaleString('es-AR')}k`;
  }
  return `$${tick.toLocaleString('es-AR')}`;
};

export default function InvestmentsPage() {
  return (
    <div className="relative flex flex-col flex-1 -m-4 lg:-m-6">
       <Image
            src="https://picsum.photos/seed/finance-bg/1200/800"
            alt="Fondo financiero abstracto"
            fill
            className="object-cover"
            data-ai-hint="abstract finance"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      
      <div className="relative z-10 flex-1 p-4 lg:p-6 overflow-y-auto">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold md:text-2xl text-white">Inversiones</h1>
        </div>
        
        <div className="grid gap-6 mt-4">

            <Card className="shadow-lg bg-card/80 backdrop-blur-sm border-white/20 text-card-foreground">
                <CardHeader>
                    <CardTitle>Tu Dinero Puede Crecer Más Rápido</CardTitle>
                    <CardDescription>
                        Aún no tienes inversiones activas. Descubre cómo una pequeña inversión hoy puede convertirse en un gran capital mañana.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[250px] w-full">
                        <p className="text-sm text-muted-foreground mb-2">Crecimiento proyectado de una inversión inicial de $50,000 ARS:</p>
                        <ResponsiveContainer width="100%" height="100%">
                            <RechartsLineChart data={growthData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={formatYAxis} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'hsl(var(--background) / 0.8)',
                                        borderColor: 'hsl(var(--border))'
                                    }}
                                    formatter={(value: number) => [`$${value.toLocaleString('es-AR')}`, 'Valor']}
                                />
                                <Line type="monotone" dataKey="valor" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: 'hsl(var(--primary))' }} activeDot={{ r: 8 }} />
                            </RechartsLineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            <div>
                <h2 className="text-lg font-semibold mb-4 text-white">Elige tu Estrategia: Fondos de Inversión</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    
                    <Card className="bg-card/80 backdrop-blur-sm border-white/20 text-card-foreground">
                        <CardHeader>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-primary/10 rounded-lg"><Zap className="h-6 w-6 text-primary" /></div>
                                <CardTitle className="text-lg">Fondo Tecnológico</CardTitle>
                            </div>
                            <CardDescription>Invierte en las empresas que están definiendo el futuro. Alto potencial de crecimiento.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[100px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RechartsBarChart data={techPerformanceData}>
                                        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={10} />
                                        <Tooltip
                                            cursor={{fill: 'hsl(var(--muted) / 0.3)'}}
                                            contentStyle={{
                                                backgroundColor: 'hsl(var(--background) / 0.8)',
                                                borderColor: 'hsl(var(--border))'
                                            }}
                                            formatter={(value: number) => [`${value}%`, 'Rendimiento']}
                                        />
                                        <Bar dataKey="rendimiento" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                    </RechartsBarChart>
                                </ResponsiveContainer>
                            </div>
                             <Button className="w-full mt-4" disabled>Empezar a invertir</Button>
                        </CardContent>
                    </Card>

                    <Card className="bg-card/80 backdrop-blur-sm border-white/20 text-card-foreground">
                        <CardHeader>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-primary/10 rounded-lg"><TrendingUp className="h-6 w-6 text-primary" /></div>
                                <CardTitle className="text-lg">Fondo de Renta Fija</CardTitle>
                            </div>
                            <CardDescription>Ideal para perfiles conservadores. Ofrece un crecimiento estable y predecible.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="h-[100px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RechartsBarChart data={stablePerformanceData}>
                                        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={10} />
                                        <Tooltip
                                             cursor={{fill: 'hsl(var(--muted) / 0.3)'}}
                                            contentStyle={{
                                                backgroundColor: 'hsl(var(--background) / 0.8)',
                                                borderColor: 'hsl(var(--border))'
                                            }}
                                            formatter={(value: number) => [`${value}%`, 'Rendimiento']}
                                        />
                                        <Bar dataKey="rendimiento" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                                    </RechartsBarChart>
                                </ResponsiveContainer>
                            </div>
                            <Button className="w-full mt-4" disabled>Empezar a invertir</Button>
                        </CardContent>
                    </Card>

                    <Card className="bg-card/80 backdrop-blur-sm border-white/20 text-card-foreground">
                        <CardHeader>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-primary/10 rounded-lg"><Leaf className="h-6 w-6 text-primary" /></div>
                                <CardTitle className="text-lg">Fondo Sustentable</CardTitle>
                            </div>
                            <CardDescription>Apoya a empresas con impacto positivo en el medio ambiente. Invierte con propósito.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="h-[100px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RechartsBarChart data={greenPerformanceData}>
                                        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={10} />
                                        <Tooltip
                                            cursor={{fill: 'hsl(var(--muted) / 0.3)'}}
                                            contentStyle={{
                                                backgroundColor: 'hsl(var(--background) / 0.8)',
                                                borderColor: 'hsl(var(--border))'
                                            }}
                                            formatter={(value: number) => [`${value}%`, 'Rendimiento']}
                                        />
                                        <Bar dataKey="rendimiento" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                                    </RechartsBarChart>
                                </ResponsiveContainer>
                            </div>
                            <Button className="w-full mt-4" disabled>Empezar a invertir</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
