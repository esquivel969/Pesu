
'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function LoanCalculator() {
  const [amount, setAmount] = useState(50000);
  const [term, setTerm] = useState(3);
  const [isLoading, setIsLoading] = useState(false);

  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const TNA = 0.85; // Tasa Nominal Anual (85%)

  const monthlyPayment = useMemo(() => {
    const monthlyRate = TNA / 12;
    if (monthlyRate === 0) {
      return amount / term;
    }
    const payment = (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -term));
    return payment;
  }, [amount, term, TNA]);

  const totalPayment = useMemo(() => {
    return monthlyPayment * term;
  }, [monthlyPayment, term]);

  const handleLoanRequest = async () => {
    if (!user) {
        toast({
            variant: 'destructive',
            title: 'Error de autenticación',
            description: 'Debes iniciar sesión para solicitar un préstamo.',
        });
        return;
    }

    setIsLoading(true);

    try {
        await addDoc(collection(db, "loan_requests"), {
            userId: user.uid,
            amount: amount,
            term: term,
            status: 'pending',
            createdAt: serverTimestamp(),
            tna: TNA,
            monthlyPayment: monthlyPayment,
        });

        toast({
            title: '¡Solicitud recibida!',
            description: 'Estamos procesando tu préstamo. Serás redirigido en unos segundos.',
        });
        
        setTimeout(() => {
            router.push('/dashboard');
        }, 3000)

    } catch (error) {
        console.error("Error creating loan request:", error);
        toast({
            variant: 'destructive',
            title: 'Error al solicitar',
            description: 'No pudimos procesar tu solicitud. Por favor, intenta de nuevo.',
        });
        setIsLoading(false);
    }
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle>Calculadora de Préstamos</CardTitle>
        <CardDescription>Ajusta el monto y el plazo para ver tu cuota mensual.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label htmlFor="amount" className="font-medium">Monto del Préstamo</label>
            <span className="text-2xl font-bold text-primary">${amount.toLocaleString('es-AR')}</span>
          </div>
          <Slider
            id="amount"
            min={50000}
            max={250000}
            step={10000}
            value={[amount]}
            onValueChange={(value) => setAmount(value[0])}
          />
           <div className="flex justify-between text-xs text-muted-foreground">
            <span>$50.000</span>
            <span>$250.000</span>
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label htmlFor="term" className="font-medium">Plazo</label>
            <span className="text-2xl font-bold text-primary">{term} meses</span>
          </div>
          <Slider
            id="term"
            min={3}
            max={6}
            step={1}
            value={[term]}
            onValueChange={(value) => setTerm(value[0])}
          />
           <div className="flex justify-between text-xs text-muted-foreground">
            <span>3 meses</span>
            <span>6 meses</span>
          </div>
        </div>
        
        <div className="rounded-lg bg-muted p-4 space-y-3">
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">Cuota mensual estimada</p>
            <p className="text-lg font-semibold">${monthlyPayment.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">Total a devolver</p>
            <p className="text-sm font-medium">${totalPayment.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          </div>
           <div className="flex justify-between items-center text-xs text-muted-foreground pt-2">
              <span>Tasa Nominal Anual (TNA)</span>
              <span>{TNA * 100}%</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" size="lg" onClick={handleLoanRequest} disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Solicitar ahora
        </Button>
      </CardFooter>
    </Card>
  );
}
