
'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';

export default function Step4Completion() {
    const router = useRouter();

    const handleFinish = () => {
        router.push('/dashboard');
    }

    return (
        <Card className="bg-card/80 backdrop-blur-sm border-white/20 text-card-foreground overflow-hidden">
             <div className="absolute inset-0 bg-gradient-radial from-green-500/10 to-transparent to-70% -z-10" />
            <CardHeader className="items-center text-center">
                <CheckCircle2 className="h-16 w-16 text-green-500 mb-4" />
                <CardTitle className="text-2xl">¡Verificación completada!</CardTitle>
                <CardDescription>Tu identidad ha sido verificada con éxito.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center text-center space-y-4">
                 <p className="text-sm text-muted-foreground">
                    Ahora tienes acceso completo a todas las funcionalidades de PesoPal, incluyendo transferencias, pagos y préstamos.
                </p>
                <Badge variant="secondary" className="border-green-500/50 text-green-500 bg-green-500/10">
                    Identidad Verificada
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
