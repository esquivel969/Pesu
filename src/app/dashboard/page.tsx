
"use client";

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import { Loader2, ArrowUpRight, ArrowDownLeft, PieChart, LineChart, Wallet, Send, Landmark } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, getDocs, orderBy, query, limit, writeBatch, serverTimestamp } from "firebase/firestore";
import { Button } from '@/components/ui/button';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import WelcomeBonus from '@/components/dashboard/welcome-bonus';
import { useToast } from '@/hooks/use-toast';

type Transaction = {
  id: string;
  type: 'deposit' | 'expense';
  amount: number;
  description: string;
  date: string;
}

const investmentData = [
  { name: 'Acciones', value: 45000 },
  { name: 'CEDEARs', value: 30000 },
  { name: 'Cripto', value: 25000 },
];

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  
  const [balance, setBalance] = useState<number | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isNewUser, setIsNewUser] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  const fetchUserData = useCallback(async () => {
    if (user) {
      try {
        const userDocRef = doc(db, "users", user.uid);
        const userDocSnap = await getDoc(userDocRef);
        
        if (userDocSnap.exists()) {
          const userData = userDocSnap.data();
          setBalance(userData.balance);
          setIsNewUser(!userData.bonusAwarded);
        } else {
          // If user doc doesn't exist, it might be a very new user.
          // Let's assume balance is 0 and they are a new user.
          setBalance(0);
          setIsNewUser(true);
        }

        const transactionsColRef = collection(db, "users", user.uid, "transactions");
        const q = query(transactionsColRef, orderBy("date", "desc"), limit(5));
        const querySnapshot = await getDocs(q);
        const fetchedTransactions: Transaction[] = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          fetchedTransactions.push({
            id: doc.id,
            type: data.type,
            amount: data.amount,
            description: data.description,
            date: data.date.toDate().toLocaleDateString('es-AR', { day: 'numeric', month: 'short' })
          });
        });
        setTransactions(fetchedTransactions);
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoadingData(false);
      }
    }
  }, [user]);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  useEffect(() => {
    if (isNewUser && user && balance === 0) { // Only award bonus if balance is 0
      const timer = setTimeout(async () => {
        const welcomeBonus = 10000;
        const userDocRef = doc(db, "users", user.uid);

        const batch = writeBatch(db);
        
        // Use set with merge true in case the doc was just created
        batch.set(userDocRef, {
          balance: welcomeBonus,
          bonusAwarded: true,
          createdAt: serverTimestamp() // ensure createdAt is set
        }, { merge: true });

        const transactionDocRef = doc(collection(db, "users", user.uid, "transactions"));
        batch.set(transactionDocRef, {
          amount: welcomeBonus,
          date: serverTimestamp(),
          description: "Bono de Bienvenida",
          type: "deposit",
        });

        try {
          await batch.commit();
          toast({
            title: "¡Bono acreditado!",
            description: "Hemos sumado $10,000 ARS a tu cuenta.",
          });
          // Re-fetch data to update UI
          fetchUserData();
        } catch (error) {
          console.error("Error awarding bonus:", error);
        }
      }, 5000); // 5 seconds delay

      return () => clearTimeout(timer);
    }
  }, [isNewUser, user, balance, fetchUserData, toast]);

  if (authLoading || loadingData || !user) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-150px)]">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold md:text-2xl">Resumen</h1>
      </div>

      {isNewUser && <WelcomeBonus />}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1 bg-gradient-to-br from-primary to-accent/80 border-none text-primary-foreground shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-base">Saldo Actual</CardTitle>
              <CardDescription className="text-primary-foreground/80">Disponible en tu cuenta.</CardDescription>
            </div>
            <Wallet className="h-8 w-8 text-primary-foreground/50"/>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">
                {balance !== null ? `$${balance.toLocaleString('es-AR')}` : <Loader2 className="h-6 w-6 animate-spin" />}
            </p>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle className="text-base">Acciones Rápidas</CardTitle>
                <CardDescription>Operaciones a un toque.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <Button variant="outline" className="flex flex-col h-20 w-full text-xs">
                    <Landmark className="h-6 w-6 mb-1"/>
                    <span>Depositar</span>
                </Button>
                <Button variant="outline" className="flex flex-col h-20 w-full text-xs">
                    <Send className="h-6 w-6 mb-1"/>
                    <span>Transferir</span>
                </Button>
                 <Button variant="outline" className="flex flex-col h-20 w-full text-xs">
                    <Wallet className="h-6 w-6 mb-1"/>
                    <span>Pagar</span>
                </Button>
                 <Button variant="outline" className="flex flex-col h-20 w-full text-xs">
                    <PieChart className="h-6 w-6 mb-1"/>
                    <span>Analizar</span>
                </Button>
            </CardContent>
        </Card>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="lg:col-span-2">
                <CardHeader>
                <CardTitle className="text-base">Movimientos Recientes</CardTitle>
                </CardHeader>
                <CardContent>
                    {transactions.length > 0 ? (
                        <div className="space-y-4">
                            {transactions.map((t) => (
                            <div key={t.id} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                <Avatar className="h-9 w-9 bg-muted">
                                    <AvatarFallback>
                                    {t.type === 'deposit' ? 
                                        <ArrowDownLeft className="h-4 w-4 text-green-500" /> : 
                                        <ArrowUpRight className="h-4 w-4 text-red-500" />}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-medium text-sm">{t.description}</p>
                                    <p className="text-xs text-muted-foreground">{t.date}</p>
                                </div>
                                </div>
                                <p className={`font-semibold text-sm ${t.type === 'deposit' ? 'text-green-500' : 'text-foreground'}`}>
                                {t.type === 'deposit' ? '+' : '-'}${t.amount.toLocaleString('es-AR')}
                                </p>
                            </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-6">
                            <p className="text-sm text-muted-foreground">No hay movimientos recientes.</p>
                            <p className="text-xs text-muted-foreground">Tu historial de transacciones aparecerá aquí.</p>
                        </div>
                    )}
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="text-base">Resumen de Inversiones</CardTitle>
                    <CardDescription>Tu cartera de un vistazo.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Total Invertido</span>
                        <span className="font-bold text-lg">$100,000 ARS</span>
                    </div>
                     <ResponsiveContainer width="100%" height={120}>
                        <BarChart data={investmentData} margin={{ top: 10, right: 0, left: -20, bottom: -10 }}>
                            <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} axisLine={false}/>
                            <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `$${Number(value) / 1000}k`}/>
                            <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                     <Button className="w-full mt-2" size="sm" onClick={() => router.push('/dashboard/investments')}>
                        <LineChart className="mr-2 h-4 w-4" />
                        Ver mis Inversiones
                    </Button>
                </CardContent>
            </Card>
        </div>
    </>
  );
}
