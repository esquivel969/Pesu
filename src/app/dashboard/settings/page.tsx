
import VerificationForm from "@/components/dashboard/settings/verification-form";
import Image from "next/image";

export default function SettingsPage() {
  return (
    <>
        <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold md:text-2xl">Verificación de Identidad</h1>
        </div>

        <div className="relative flex-1 rounded-xl mt-4 flex justify-center items-center overflow-hidden p-4 md:p-0">
            <Image
                src="https://picsum.photos/seed/cool-background/1200/800"
                alt="Fondo abstracto"
                fill
                className="object-cover"
                data-ai-hint="abstract background"
            />
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
            <div className="relative w-full max-w-2xl">
                <VerificationForm />
            </div>
        </div>
    </>
  );
}
