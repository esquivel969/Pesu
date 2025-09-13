"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import LoginForm from "./login-form"
import SignupForm from "./signup-form"
import { Landmark } from "lucide-react"
import { DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog"

export default function AuthTabs() {
  return (
    <>
      <DialogHeader className="text-center px-6 pt-6">
          <div className="mx-auto mb-4">
              <Landmark className="h-10 w-10 text-primary" />
          </div>
          <DialogTitle className="text-2xl">Bienvenido a PesoPal</DialogTitle>
          <DialogDescription className="sr-only">
            Usa las pestañas para navegar entre iniciar sesión y crear una cuenta nueva.
          </DialogDescription>
      </DialogHeader>
      <Tabs defaultValue="login" className="w-full px-6 pb-6">
          <TabsList className="grid w-full grid-cols-2 bg-muted/60 mx-auto rounded-md mb-4">
              <TabsTrigger value="login">Iniciar Sesión</TabsTrigger>
              <TabsTrigger value="signup">Crear Cuenta</TabsTrigger>
          </TabsList>
          <TabsContent value="login" className="p-0">
              <LoginForm />
          </TabsContent>
          <TabsContent value="signup" className="p-0">
              <SignupForm />
          </TabsContent>
      </Tabs>
    </>
  )
}
