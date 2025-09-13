"use client";

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Header from '@/components/shared/header';
import { Loader2, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import WelcomeBonus from '@/components/dashboard/welcome-bonus';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const transactions = [
  { type: 'deposit', amount: 25000, description: 'Sueldo', date: 'Hace 2 días', icon: <ArrowDownLeft className="h-5 w-5 text-green-500" /> },
  { type: 'expense', amount: 3500, description: 'Supermercado', date: 'Hace 3 días', icon: <ArrowUpRight className="h-5 w-5 text-red-500" /> },
  { type: 'expense', amount: 1200, description: 'Transporte', date: 'Hace 4 días', icon: <ArrowUpRight className="h-5 w-5 text-red-500" /> },
  { type: 'expense', amount: 5000, description: 'Alquiler', date: 'Hace 5 días', icon: <ArrowUpRight className="h-5 w-5 text-red-500" /> },
]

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

  return (
    <div className="flex flex-col min-h-screen bg-muted/40">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto py-8 px-4 md:px-6">
          <WelcomeBonus />

          <div className="grid gap-8 md:grid-cols-3">
            <Card className="md:col-span-1">
              <CardHeader>
                <CardTitle>Saldo Actual</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold">$15,300.00 <span className="text-lg font-normal text-muted-foreground">ARS</span></p>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Movimientos Recientes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((t, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-10 w-10 bg-muted">
                           <AvatarFallback>{t.icon}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{t.description}</p>
                          <p className="text-sm text-muted-foreground">{t.date}</p>
                        </div>
                      </div>
                      <p className={`font-semibold ${t.type === 'deposit' ? 'text-green-500' : 'text-foreground'}`}>
                        {t.type === 'deposit' ? '+' : '-'}${t.amount.toLocaleString('es-AR')}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}
