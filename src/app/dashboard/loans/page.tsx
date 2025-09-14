

import LoanCalculator from "@/components/dashboard/loan-calculator";
import Image from "next/image";

export default function LoansPage() {
  return (
    <div className="relative flex flex-col flex-1 -m-4 lg:-m-6">
        <Image
            src="https://picsum.photos/seed/abstract-desk/1200/800"
            alt="Fondo abstracto de oficina"
            fill
            className="object-cover"
            data-ai-hint="abstract office"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        
        <div className="relative z-10 flex-1 flex flex-col p-4 lg:p-6 overflow-y-auto">
             <div className="flex items-center justify-between mb-4">
                <h1 className="text-xl font-semibold md:text-2xl text-white">Préstamos Personales</h1>
            </div>

            <div className="flex-1 flex justify-center items-center">
                <div className="w-full max-w-2xl">
                    <h2 className="text-2xl md:text-3xl font-bold text-center text-white">
                        Tu préstamo pre-aprobado está listo
                    </h2>
                    <p className="text-neutral-300 text-center mt-2 mb-8">
                        Como nuevo miembro de PesoPal, tienes acceso a condiciones especiales. Completa los datos y obtén tu dinero al instante.
                    </p>
                    <LoanCalculator />
                </div>
            </div>
        </div>
    </div>
  );
}
