"use client";

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function Hero() {
  const router = useRouter();
  return (
    <section className="relative bg-card py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
            Beneficios exclusivos con <span className="text-primary">PesoPal</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Abre tu primera cuenta hoy y recibe un regalo de <span className="font-bold text-accent-foreground">$10,000 ARS</span>. Gestiona tus finanzas de forma fácil y segura.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button size="lg" onClick={() => router.push('/signup')} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Crear mi cuenta
            </Button>
            <Button size="lg" variant="outline" onClick={() => document.getElementById('benefits')?.scrollIntoView({ behavior: 'smooth' })}>
              Ver beneficios
            </Button>
          </div>
        </div>
        <div className="relative h-64 md:h-[400px] w-full">
            <Image
                src="https://picsum.photos/seed/finance/800/600"
                alt="Digital banking illustration"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-lg shadow-lg"
                data-ai-hint="digital banking"
                priority
            />
        </div>
      </div>
    </section>
  );
}
