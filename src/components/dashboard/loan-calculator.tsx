
'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';

export default function LoanCalculator() {
  const [amount, setAmount] = useState(50000);
  const [term, setTerm] = useState(12);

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
            max={5000000}
            step={10000}
            value={[amount]}
            onValueChange={(value) => setAmount(value[0])}
          />
           <div className="flex justify-between text-xs text-muted-foreground">
            <span>$50.000</span>
            <span>$5.000.000</span>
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
            max={36}
            step={1}
            value={[term]}
            onValueChange={(value) => setTerm(value[0])}
          />
           <div className="flex justify-between text-xs text-muted-foreground">
            <span>3 meses</span>
            <span>36 meses</span>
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
        <Button className="w-full" size="lg">Solicitar ahora</Button>
      </CardFooter>
    </Card>
  );
}
