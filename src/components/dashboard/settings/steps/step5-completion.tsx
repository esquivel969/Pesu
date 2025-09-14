
'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';

export default function Step5Completion() {
    const router = useRouter();

    const handleFinish = () => {
        router.push('/dashboard');
    }

    return (
        <Card className="bg-card/80 backdrop-blur-sm border-white/20 text-card-foreground overflow-hidden">
            <div className="absolute inset-0 bg-gradient-radial from-yellow-500/10 to-transparent to-70% -z-10" />
            <CardHeader className="items-center text-center">
                <Clock className="h-16 w-16 text-yellow-500 mb-4" />
                <CardTitle className="text-2xl">Solicitud en Revisión</CardTitle>
                <CardDescription>¡Gracias por tu paciencia! Ya casi terminamos.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center text-center space-y-4">
                 <p className="text-sm text-muted-foreground">
                    Hemos recibido tus datos y nuestro equipo los está revisando. Normalmente, este proceso toma solo unos minutos. Te enviaremos una notificación tan pronto como tu cuenta esté verificada.
                </p>
                <Badge variant="outline" className="border-yellow-500/50 text-yellow-500 bg-yellow-500/10">
                    En Revisión
                </Badge>
            </CardContent>
            <CardFooter className="border-t border-white/10 px-6 py-4 flex justify-center">
                <Button onClick={handleFinish} className="bg-primary/90 hover:bg-primary/80 h-9 px-8">
                    Finalizar
                </Button>
            </CardFooter>
        </Card>
    );
}
