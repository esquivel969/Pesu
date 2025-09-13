"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import LoginForm from "./login-form"
import SignupForm from "./signup-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Landmark } from "lucide-react"
import { DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog"

export default function AuthTabs() {
  return (
    <>
      <DialogHeader className="text-center px-6 pt-6 pb-0">
          <div className="mx-auto mb-4">
              <Landmark className="h-12 w-12 text-primary" />
          </div>
          <DialogTitle className="text-2xl">Bienvenido a PesoPal</DialogTitle>
          <DialogDescription>
            Usa las pestañas para navegar entre iniciar sesión y crear una cuenta nueva.
          </DialogDescription>
      </DialogHeader>
      <Tabs defaultValue="login" className="w-full px-6 pb-6">
          <TabsList className="grid w-full grid-cols-2 bg-muted/60 mx-auto rounded-md">
              <TabsTrigger value="login">Iniciar Sesión</TabsTrigger>
              <TabsTrigger value="signup">Crear Cuenta</TabsTrigger>
          </TabsList>
          <TabsContent value="login" className="p-0 pt-4">
              <LoginForm />
          </TabsContent>
          <TabsContent value="signup" className="p-0 pt-4">
              <SignupForm />
          </TabsContent>
      </Tabs>
    </>
  )
}
