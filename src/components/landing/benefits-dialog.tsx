
"use client";

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DollarSign, ShieldCheck, Smartphone, Gift } from 'lucide-react';

const benefits = [
  {
    icon: <Gift className="h-8 w-8 text-primary" />,
    title: 'Bono de Bienvenida',
    description: 'Recibe $10,000 ARS al abrir tu primera cuenta con nosotros. Sin condiciones ocultas.',
  },
  {
    icon: <DollarSign className="h-8 w-8 text-primary" />,
    title: 'Cero Comisiones',
    description: 'Disfruta de transferencias y mantenimiento de cuenta sin costo alguno. Tu dinero es tuyo.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Seguridad Avanzada',
    description: 'Protegemos tu cuenta con autenticación biométrica y detección de fraude con IA.',
  },
  {
    icon: <Smartphone className="h-8 w-8 text-primary" />,
    title: 'App Intuitiva',
    description: 'Gestiona tus finanzas desde cualquier lugar con nuestra aplicación móvil fácil de usar.',
  },
];

export default function BenefitsDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm">
          Ver beneficios
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl bg-card/80 backdrop-blur-sm border-border rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center mb-4">Todo lo que necesitas en un solo lugar</DialogTitle>
          <DialogDescription className="sr-only">Una lista de los beneficios de usar PesoPal.</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex items-start gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                {benefit.icon}
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
