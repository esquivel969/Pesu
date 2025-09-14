
'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Info } from 'lucide-react';

export default function WelcomeBonus() {
  return (
    <Card className="bg-gradient-to-r from-primary/90 to-accent/90 border-none text-primary-foreground shadow-lg animate-gradient-move bg-[length:200%_200%]">
      <CardHeader className="flex flex-row items-center gap-4">
        <Info className="h-8 w-8" />
        <div>
          <CardTitle className="text-xl">Bono de Bienvenida en camino</CardTitle>
          <CardDescription className="text-primary-foreground/80">Estamos procesando tu regalo de bienvenida.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold">$10,000 ARS</p>
        <p className="text-primary-foreground/80 mt-1">Se acreditarán en tu cuenta dentro de los próximos segundos.</p>
      </CardContent>
    </Card>
  );
}
