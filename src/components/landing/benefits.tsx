import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Todo lo que necesitas en un solo lugar</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            En PesoPal, te ofrecemos herramientas financieras modernas para simplificar tu vida y potenciar tu crecimiento económico.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="text-center shadow-md hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="items-center">
                <div className="p-4 bg-accent/10 rounded-full">
                  {benefit.icon}
                </div>
                <CardTitle className="pt-4">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
