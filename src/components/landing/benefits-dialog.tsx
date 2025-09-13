"use client";

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { DollarSign, ShieldCheck, Smartphone, Gift } from 'lucide-react';

const benefits = [
  {
    icon: <Gift className="h-8 w-8 text-accent" />,
    title: 'Bono de Bienvenida',
    description: 'Recibe $10,000 ARS al abrir tu primera cuenta con nosotros. Sin condiciones ocultas.',
  },
  {
    icon: <DollarSign className="h-8 w-8 text-accent" />,
    title: 'Cero Comisiones',
    description: 'Disfruta de transferencias y mantenimiento de cuenta sin costo alguno. Tu dinero es tuyo.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-accent" />,
    title: 'Seguridad Avanzada',
    description: 'Protegemos tu cuenta con autenticación biométrica y detección de fraude con IA.',
  },
  {
    icon: <Smartphone className="h-8 w-8 text-accent" />,
    title: 'App Intuitiva',
    description: 'Gestiona tus finanzas desde cualquier lugar con nuestra aplicación móvil fácil de usar.',
  },
];

export default function BenefitsDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
          Ver beneficios
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[650px]">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center mb-4">Todo lo que necesitas en un solo lugar</DialogTitle>
          <DialogDescription className="sr-only">Una lista de los beneficios de usar PesoPal.</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="text-center border-0 shadow-none">
              <CardHeader className="items-center">
                <div className="p-3 bg-accent/10 rounded-full">
                  {benefit.icon}
                </div>
                <CardTitle className="pt-2 text-base">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
