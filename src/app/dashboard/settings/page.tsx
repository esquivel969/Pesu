
import ProfileForm from "@/components/dashboard/settings/profile-form";
import SecurityForm from "@/components/dashboard/settings/security-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SettingsPage() {
  return (
    <>
        <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold md:text-2xl">Configuración</h1>
        </div>

        <div className="flex-1 rounded-xl bg-muted/30 p-4 mt-4 flex justify-center">
            <div className="w-full max-w-2xl">
                 <Tabs defaultValue="profile">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="profile">Perfil</TabsTrigger>
                        <TabsTrigger value="security">Seguridad</TabsTrigger>
                    </TabsList>
                    <TabsContent value="profile">
                       <ProfileForm />
                    </TabsContent>
                    <TabsContent value="security">
                        <SecurityForm />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    </>
  );
}
