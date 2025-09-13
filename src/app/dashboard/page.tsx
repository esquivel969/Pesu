"use client";

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';
import WelcomeBonus from '@/components/dashboard/welcome-bonus';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  // Heuristic to check if the user is new.
  const isNewUser = user.metadata.creationTime === user.metadata.lastSignInTime;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-background">
        <div className="container mx-auto py-12 px-4 md:px-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Hola, {user.displayName || user.email?.split('@')[0]}!</h1>
            <p className="text-muted-foreground">Bienvenido a tu panel de control financiero.</p>
          </div>

          {isNewUser && <WelcomeBonus />}
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-8">
            <Card>
                <CardHeader>
                    <CardTitle>Saldo Actual</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-4xl font-bold">$10,000.00 <span className="text-lg font-normal text-muted-foreground">ARS</span></p>
                    <p className="text-sm text-accent-foreground mt-2">+ $10,000.00 de bienvenida</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Últimos Movimientos</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="font-medium">Bono de bienvenida</p>
                                <p className="text-sm text-muted-foreground">Registro de cuenta</p>
                            </div>
                            <p className="text-green-500 font-medium">+$10,000.00</p>
                        </div>
                        <Separator />
                        <p className="text-center text-muted-foreground pt-4">No hay más movimientos.</p>
                    </div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Acciones Rápidas</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                     <Button disabled>Enviar Dinero</Button>
                     <Button variant="secondary" disabled>Recibir Dinero</Button>
                     <p className="text-center text-xs text-muted-foreground pt-4">Más acciones próximamente...</p>
                </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
