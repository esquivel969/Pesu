import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Gift } from 'lucide-react';

export default function WelcomeBonus() {
  return (
    <Card className="bg-gradient-to-r from-primary to-accent border-none text-primary-foreground mb-8 shadow-lg">
      <CardHeader className="flex flex-row items-center gap-4">
        <Gift className="h-10 w-10" />
        <div>
          <CardTitle className="text-2xl">¡Felicidades!</CardTitle>
          <CardDescription className="text-primary-foreground/80">Has recibido tu bono de bienvenida.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">$10,000 ARS</p>
        <p className="text-primary-foreground/80 mt-1">han sido acreditados en tu cuenta como regalo.</p>
      </CardContent>
    </Card>
  );
}
