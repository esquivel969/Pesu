
"use client";

import { useAuth } from '@/hooks/use-auth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import { Loader2, ArrowUpRight, ArrowDownLeft, HandCoins, Wallet, Send, Landmark, ShieldAlert } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, getDocs, orderBy, query, limit, writeBatch, serverTimestamp } from "firebase/firestore";
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import WelcomeBonus from '@/components/dashboard/welcome-bonus';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

type Transaction = {
  id: string;
  type: 'deposit' | 'expense';
  amount: number;
  description: string;
  date: string;
}

const VerifyIdentityDialog = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();
    const handleVerification = () => {
        router.push('/dashboard/settings');
    };

    return (
        <AlertDialog>
        <AlertDialogTrigger asChild>
            {children}
        </AlertDialogTrigger>
        <AlertDialogContent>
            <AlertDialogHeader>
            <div className="flex justify-center">
                <ShieldAlert className="h-12 w-12 text-yellow-500" />
            </div>
            <AlertDialogTitle className="text-center text-xl pt-2">Verificación de Identidad Requerida</AlertDialogTitle>
            <AlertDialogDescription className="text-center pt-2">
                Para proteger tu cuenta, necesitamos que verifiques tu identidad antes de poder realizar operaciones. 
                Puedes hacerlo desde la sección de configuración.
            </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="sm:justify-center">
            <AlertDialogCancel>Más tarde</AlertDialogCancel>
            <AlertDialogAction asChild>
                <Button onClick={handleVerification}>Verificar ahora</Button>
            </AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
        </AlertDialog>
    );
}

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
    if (isNewUser && user && balance === 0) {
      const timer = setTimeout(async () => {
        const welcomeBonus = 10000;
        const userDocRef = doc(db, "users", user.uid);

        const batch = writeBatch(db);
        
        batch.set(userDocRef, {
          balance: welcomeBonus,
          bonusAwarded: true,
          createdAt: serverTimestamp()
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
          fetchUserData();
        } catch (error) {
          console.error("Error awarding bonus:", error);
        }
      }, 5000);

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
            <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    <VerifyIdentityDialog>
                        <Button variant="outline" className="flex flex-col h-20 w-full justify-center items-center text-xs">
                            <Landmark className="h-6 w-6 mb-1"/>
                            <span>Depositar</span>
                        </Button>
                    </VerifyIdentityDialog>
                    <VerifyIdentityDialog>
                        <Button variant="outline" className="flex flex-col h-20 w-full justify-center items-center text-xs">
                            <Send className="h-6 w-6 mb-1"/>
                            <span>Transferir</span>
                        </Button>
                    </VerifyIdentityDialog>
                    <VerifyIdentityDialog>
                         <Button variant="outline" className="flex flex-col h-20 w-full justify-center items-center text-xs">
                            <Wallet className="h-6 w-6 mb-1"/>
                            <span>Pagar</span>
                        </Button>
                    </VerifyIdentityDialog>
                     <Link href="/dashboard/loans" className="w-full">
                         <Button variant="outline" className="flex flex-col h-20 w-full justify-center items-center text-xs">
                            <HandCoins className="h-6 w-6 mb-1"/>
                            <span>Préstamos</span>
                        </Button>
                     </Link>
                </div>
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

            <div className="space-y-4">
               <Card className="relative overflow-hidden rounded-lg shadow-lg group h-52">
                  <Image 
                      src="https://picsum.photos/seed/gas-station/600/400" 
                      alt="Promoción YPF"
                      data-ai-hint="gas station"
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60" />
                  <CardContent className="relative h-full flex flex-col justify-between p-4">
                      <div className="flex items-start justify-between">
                          <div>
                              <h3 className="text-xl font-bold text-white">15% de descuento en YPF</h3>
                              <p className="text-white/80 text-sm">Cargá combustible los miércoles.</p>
                          </div>
                          <div className="bg-white p-2 rounded-md">
                              <p className="text-blue-600 font-bold text-sm">YPF</p>
                          </div>
                      </div>
                      <Button variant="secondary" size="sm" className="self-start">Ver detalle</Button>
                  </CardContent>
                </Card>
                <Card className="relative overflow-hidden rounded-lg shadow-lg group h-52">
                    <Image 
                        src="https://picsum.photos/seed/pharmacy/600/400" 
                        alt="Promoción Farmacity"
                        data-ai-hint="pharmacy products"
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                    <CardContent className="relative h-full flex flex-col justify-between p-4">
                        <div className="flex items-start justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-white">25% de descuento en Farmacity</h3>
                                <p className="text-white/80 text-sm">Válido en productos seleccionados.</p>
                            </div>
                            <div className="bg-white p-2 rounded-md">
                                <p className="text-green-600 font-bold text-sm">Farmacity</p>
                            </div>
                        </div>
                        <Button variant="secondary" size="sm" className="self-start">Ver condiciones</Button>
                    </CardContent>
                </Card>
            </div>

        </div>
    </>
  );

    