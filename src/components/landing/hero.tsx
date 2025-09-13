"use client";

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import BenefitsDialog from './benefits-dialog';
import { ArrowRight } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import AuthTabs from '../auth/auth-tabs';
import { useState } from 'react';

export default function Hero() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <section className="relative h-[calc(100vh-80px)] w-full overflow-hidden">
      <Image
        src="https://picsum.photos/seed/snowy-mountains/1920/1080"
        alt="Paisaje de montañas nevadas"
        fill
        className="object-cover"
        data-ai-hint="snowy mountains"
        priority
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex h-full items-center justify-center">
        <div 
          className={`container mx-auto px-4 text-center text-white transition-opacity duration-300 ${isDialogOpen ? 'opacity-0' : 'opacity-100'}`}
        >
          <div className="space-y-6 max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Recibí <span className="text-primary">$10.000 ARS</span> al crear tu cuenta
            </h1>
            <p className="text-lg md:text-xl text-neutral-200">
              Abre tu primera cuenta en PesoPal hoy mismo. Gestiona tus finanzas de forma fácil y segura.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground sm:w-auto md:px-12">
                    Crear mi cuenta gratis
                    <ArrowRight className="ml-2" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md p-0 bg-black/30 backdrop-blur-sm border-white/20 rounded-xl">
                  <AuthTabs />
                </DialogContent>
              </Dialog>
              <BenefitsDialog />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
