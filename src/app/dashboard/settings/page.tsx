
import VerificationForm from "@/components/dashboard/settings/verification-form";
import Image from "next/image";

export default function SettingsPage() {
  return (
    <div className="relative flex flex-col flex-1 -m-4 lg:-m-6">
        <Image
            src="https://picsum.photos/seed/cool-background/1200/800"
            alt="Fondo abstracto"
            fill
            className="object-cover"
            data-ai-hint="abstract background"
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
        
        <div className="relative z-10 flex-1 flex flex-col p-4 lg:p-6 overflow-y-auto">
             <div className="flex items-center justify-between mb-4">
                <h1 className="text-xl font-semibold md:text-2xl text-white">Verificación de Identidad</h1>
            </div>

            <div className="flex-1 flex justify-center items-center">
                <div className="w-full max-w-2xl">
                    <VerificationForm />
                </div>
            </div>
        </div>
    </div>
  );
}
