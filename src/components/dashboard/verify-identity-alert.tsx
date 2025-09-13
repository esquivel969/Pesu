
'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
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
import { ShieldAlert } from 'lucide-react';
import { Button } from '../ui/button';

export default function VerifyIdentityAlert({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const handleVerification = () => {
    router.push('/dashboard/settings');
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <div className="grid grid-cols-subgrid col-span-3 gap-2">
            {children}
        </div>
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
