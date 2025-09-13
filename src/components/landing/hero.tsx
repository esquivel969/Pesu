"use client";

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import BenefitsDialog from './benefits-dialog';
import { ArrowRight } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from '@/components/ui/dialog';
import SignupForm from '../auth/signup-form';

export default function Hero() {
  return (
    <div className="relative h-[calc(100vh-80px)] w-full overflow-hidden">
      <Image
        src="https://picsum.photos/seed/night-city/1920/1080"
        alt="Paisaje urbano nocturno"
        fill
        className="object-cover"
        data-ai-hint="night city"
        priority
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="container mx-auto px-4 text-center text-white">
          <div className="space-y-6 max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Recibí <span className="text-primary">$10.000 ARS</span> al crear tu cuenta
            </h1>
            <p className="text-lg md:text-xl text-neutral-200">
              Abre tu primera cuenta en PesoPal hoy mismo. Gestiona tus finanzas de forma fácil y segura.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground sm:w-auto md:px-12">
                    Crear mi cuenta gratis
                    <ArrowRight className="ml-2" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                   <DialogTitle className="sr-only">Crear cuenta</DialogTitle>
                  <SignupForm />
                </DialogContent>
              </Dialog>
              <BenefitsDialog />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
