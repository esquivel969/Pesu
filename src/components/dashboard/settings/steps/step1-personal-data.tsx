
'use client';

import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';

const formSchema = z.object({
  firstName: z.string().min(1, { message: 'El nombre es obligatorio.' }),
  lastName: z.string().min(1, { message: 'El apellido es obligatorio.' }),
  email: z.string().email(),
});

type Step1Props = {
    onNext: () => void;
};

export default function Step1PersonalData({ onNext }: Step1Props) {
    const { user } = useAuth();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    
    const previewImage = user?.photoURL || null;

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
        },
    });

    useEffect(() => {
        if (user) {
            form.reset({
                firstName: user.displayName?.split(' ')[0] || '',
                lastName: user.displayName?.split(' ').slice(1).join(' ') || '',
                email: user.email || '',
            });
        }
    }, [user, form]);

    const getInitials = (email: string | null | undefined) => {
        return email ? email.charAt(0).toUpperCase() : 'U';
    };

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true);
        // Simulate API call to save data
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log(values);
        toast({
            title: 'Datos guardados',
            description: 'Tu información personal se ha guardado.',
        });
        setIsLoading(false);
        onNext();
    }

    return (
        <Card className="bg-card/80 backdrop-blur-sm border-white/20 text-card-foreground">
            <CardHeader>
                <CardTitle>Paso 1: Tus Datos</CardTitle>
                <CardDescription>Revisa que tu información personal sea correcta. Tu email no se puede modificar.</CardDescription>
            </CardHeader>
             <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardContent className="space-y-6">
                        <div className="flex items-center gap-4">
                            <Avatar className="h-20 w-20">
                                <AvatarImage src={previewImage || ''} alt={user?.displayName || ''} />
                                <AvatarFallback className="text-2xl">{getInitials(user?.email)}</AvatarFallback>
                            </Avatar>
                             <div>
                                <Badge variant="destructive">No verificado</Badge>
                                <p className="text-xs text-muted-foreground mt-1">Completa los siguientes pasos para verificar tu identidad.</p>
                            </div>
                        </div>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                            control={form.control}
                            name="firstName"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Nombre</FormLabel>
                                <FormControl>
                                    <Input {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                            <FormField
                            control={form.control}
                            name="lastName"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Apellido</FormLabel>
                                <FormControl>
                                    <Input {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <Input {...field} disabled />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                    <CardFooter className="border-t border-white/10 px-6 py-4 flex justify-end">
                        <Button type="submit" disabled={isLoading} className="bg-primary/90 hover:bg-primary/80 h-9 px-8">
                             {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Siguiente
                        </Button>
                    </CardFooter>
                </form>
             </Form>
        </Card>
    )
}
