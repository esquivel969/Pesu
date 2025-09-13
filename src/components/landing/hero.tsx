"use client";

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import BenefitsDialog from './benefits-dialog';

export default function Hero() {
  const router = useRouter();
  return (
    <section className="relative h-[calc(100vh-80px)] w-full flex items-center justify-center text-center text-white">
      {/* Background Image */}
      <div className="absolute top-0 left-0 w-full h-full -z-20">
        <Image
          src="https://picsum.photos/seed/nature-landscape/1920/1080"
          alt="Paisaje de fondo"
          fill
          sizes="100vw"
          className="object-cover"
          data-ai-hint="landscape background"
          priority
        />
      </div>
      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 -z-10" />
      
      {/* Content */}
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-6 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Recibí <span className="text-primary">$10.000 ARS</span> al crear tu cuenta
          </h1>
          <p className="text-lg md:text-xl text-neutral-200">
            Abre tu primera cuenta en PesoPal hoy mismo. Gestiona tus finanzas de forma fácil y segura.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => router.push('/signup')} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Crear mi cuenta gratis
            </Button>
            <BenefitsDialog />
          </div>
        </div>
      </div>
    </section>
  );
}
