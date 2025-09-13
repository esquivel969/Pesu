
"use client";

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Loader2, ArrowUpRight, ArrowDownLeft, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc, collection, getDocs, orderBy, query, limit } from "firebase/firestore";

type Transaction = {
  id: string;
  type: 'deposit' | 'expense';
  amount: number;
  description: string;
  date: string;
}

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [balance, setBalance] = useState<number | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    async function fetchData() {
      if (user) {
        setLoading(true);
        try {
          // Fetch balance
          const userDocRef = doc(db, "users", user.uid);
          const userDocSnap = await getDoc(userDocRef);
          if (userDocSnap.exists()) {
            setBalance(userDocSnap.data().balance);
          } else {
            // Handle case where user doc might not exist yet
            setBalance(0);
          }

          // Fetch transactions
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
              // Format date nicely, assuming it's a Firestore Timestamp
              date: data.date.toDate().toLocaleDateString('es-AR', { day: 'numeric', month: 'short' })
            });
          });
          setTransactions(fetchedTransactions);

        } catch (error) {
          console.error("Error fetching user data:", error);
          // Optionally set an error state to show in the UI
        } finally {
          setLoading(false);
        }
      }
    }

    fetchData();
  }, [user]);

  if (authLoading || loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-150px)]">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold md:text-2xl">Resumen</h1>
      </div>

       <Card className="bg-gradient-to-r from-primary/90 to-accent/90 border-none text-primary-foreground shadow-lg">
        <CardHeader className="flex flex-row items-center gap-4">
            <Info className="h-8 w-8" />
            <div>
            <CardTitle className="text-xl">Bono de Bienvenida en camino</CardTitle>
            <CardDescription className="text-primary-foreground/80">Estamos procesando tu regalo de bienvenida de $10,000 ARS.</CardDescription>
            </div>
        </CardHeader>
        </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Saldo Actual</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">
                {balance !== null ? `$${balance.toLocaleString('es-AR')}` : <Loader2 className="h-8 w-8 animate-spin" />}
                <span className="text-lg font-normal text-muted-foreground ml-2">ARS</span>
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Movimientos Recientes</CardTitle>
        </CardHeader>
        <CardContent>
            {transactions.length > 0 ? (
                <div className="space-y-4">
                    {transactions.map((t) => (
                    <div key={t.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                        <Avatar className="h-10 w-10 bg-muted">
                            <AvatarFallback>
                            {t.type === 'deposit' ? 
                                <ArrowDownLeft className="h-5 w-5 text-green-500" /> : 
                                <ArrowUpRight className="h-5 w-5 text-red-500" />}
                            </AvatarFallback>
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
            ) : (
                <div className="text-center py-8">
                    <p className="text-muted-foreground">No hay movimientos recientes.</p>
                    <p className="text-sm text-muted-foreground">Tu historial de transacciones aparecerá aquí.</p>
                </div>
            )}
        </CardContent>
      </Card>
    </>
  );
}

