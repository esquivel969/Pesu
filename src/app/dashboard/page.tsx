
"use client";

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Loader2, ArrowUpRight, ArrowDownLeft, Gift } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { db } from '@/lib/firebase';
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
  const [isNewUser, setIsNewUser] = useState(false);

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
              date: data.date.toDate().toLocaleDateString('es-AR', { day: 'numeric', month: 'short' })
            });
          });
          setTransactions(fetchedTransactions);
          
          // Check if it's a new user by seeing if there's only one transaction (the bonus)
          if (fetchedTransactions.length === 1 && fetchedTransactions[0].description === "Bono de Bienvenida") {
            setIsNewUser(true);
          }

        } catch (error) {
          console.error("Error fetching user data:", error);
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

       {isNewUser && (
         <Card className="bg-gradient-to-r from-primary/90 to-accent/90 border-none text-primary-foreground shadow-lg">
          <CardHeader className="flex flex-row items-center gap-4">
              <Gift className="h-8 w-8" />
              <div>
              <CardTitle className="text-xl">¡Bienvenido a PesoPal!</CardTitle>
              <CardDescription className="text-primary-foreground/80">Hemos acreditado un bono de $10,000 ARS en tu cuenta.</CardDescription>
              </div>
          </CardHeader>
          </Card>
       )}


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
