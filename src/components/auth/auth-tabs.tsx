"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import LoginForm from "./login-form"
import SignupForm from "./signup-form"
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Landmark } from "lucide-react"

export default function AuthTabs() {
  return (
     <Card className="w-full max-w-md shadow-none border-0 bg-transparent">
        <CardHeader className="text-center px-6 pt-6 pb-0">
            <div className="mx-auto mb-4">
                <Landmark className="h-12 w-12 text-primary" />
            </div>
        </CardHeader>
        <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-muted/60 mx-auto rounded-md">
                <TabsTrigger value="login">Iniciar Sesión</TabsTrigger>
                <TabsTrigger value="signup">Crear Cuenta</TabsTrigger>
            </TabsList>
            <TabsContent value="login" className="p-0">
                <CardHeader className="text-center pt-4 pb-6">
                    <CardTitle className="text-2xl">Bienvenido a PesoPal</CardTitle>
                    <CardDescription>Inicia sesión para acceder a tu cuenta.</CardDescription>
                </CardHeader>
                <LoginForm />
            </TabsContent>
            <TabsContent value="signup" className="p-0">
                <CardHeader className="text-center pt-4 pb-6">
                    <CardTitle className="text-2xl">Crea tu cuenta en PesoPal</CardTitle>
                    <CardDescription>Empieza a disfrutar de los beneficios exclusivos.</CardDescription>
                </CardHeader>
                <SignupForm />
            </TabsContent>
        </Tabs>
    </Card>
  )
}
