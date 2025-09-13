
import LoanCalculator from "@/components/dashboard/loan-calculator";

export default function LoansPage() {
  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold md:text-2xl">Préstamos Personales</h1>
      </div>
      <div className="flex-1 rounded-xl bg-muted/30 p-4 mt-4 flex items-center justify-center">
          <div className="w-full max-w-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-center">
                  Solicita tu préstamo al instante
              </h2>
              <p className="text-muted-foreground text-center mt-2 mb-8">
                  Completa los datos y obtené una oferta personalizada en segundos.
              </p>
              <LoanCalculator />
          </div>
      </div>
    </>
  );
}
