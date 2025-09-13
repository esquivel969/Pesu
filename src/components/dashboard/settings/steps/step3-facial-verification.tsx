
'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Camera, CameraOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type Step3Props = {
    onNext: () => void;
    onBack: () => void;
};

export default function Step3FacialVerification({ onNext, onBack }: Step3Props) {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const getCameraPermission = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
                setHasCameraPermission(true);
            } catch (error) {
                console.error('Error accessing camera:', error);
                setHasCameraPermission(false);
                toast({
                    variant: 'destructive',
                    title: 'Acceso a la cámara denegado',
                    description: 'Habilita los permisos de cámara en tu navegador para continuar.',
                });
            }
        };
        getCameraPermission();
        
        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        }
    }, [toast]);
    
    async function onCapture() {
        if (!hasCameraPermission) {
            toast({
                variant: 'destructive',
                title: 'No se puede capturar la imagen',
                description: 'Asegúrate de que la cámara esté habilitada y funcionando.',
            });
            return;
        }

        setIsLoading(true);
        // Simulate API call for face verification
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        toast({
            title: '¡Selfie capturada!',
            description: 'Tu verificación facial se ha procesado.',
        });

        setIsLoading(false);
        onNext();
    }

    return (
        <Card className="bg-card/80 backdrop-blur-sm border-white/20 text-card-foreground">
            <CardHeader>
                <CardTitle>Paso 3: Verificación Facial</CardTitle>
                <CardDescription>Centra tu rostro en el óvalo y presiona el botón para tomar la foto.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center items-center">
                <div className="w-[300px] h-[400px] md:w-[400px] md:h-[300px] rounded-lg bg-black/50 overflow-hidden relative flex justify-center items-center">
                    {hasCameraPermission === null && (
                         <div className="text-center text-muted-foreground">
                            <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                            <p className="mt-2 text-sm">Iniciando cámara...</p>
                        </div>
                    )}
                    {hasCameraPermission === false && (
                        <div className="w-full p-4">
                            <Alert variant="destructive">
                                <CameraOff className="h-4 w-4" />
                                <AlertTitle>Cámara no disponible</AlertTitle>
                                <AlertDescription>
                                No pudimos acceder a tu cámara. Por favor, verifica los permisos en tu navegador y recarga la página.
                                </AlertDescription>
                            </Alert>
                        </div>
                    )}
                    {hasCameraPermission && (
                         <>
                            <video 
                                ref={videoRef} 
                                className="w-full h-full object-cover" 
                                autoPlay 
                                muted 
                                playsInline
                            />
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <svg className="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
                                    <defs>
                                        <mask id="oval-mask">
                                            <rect width="400" height="300" fill="white" />
                                            <ellipse cx="200" cy="150" rx="100" ry="140" fill="black" />
                                        </mask>
                                    </defs>
                                    <rect width="400" height="300" fill="rgba(0,0,0,0.6)" mask="url(#oval-mask)" />
                                </svg>
                            </div>
                         </>
                    )}
                </div>
            </CardContent>
            <CardFooter className="border-t border-white/10 px-6 py-4 flex justify-between items-center">
                <Button type="button" variant="ghost" onClick={onBack} disabled={isLoading}>
                    Anterior
                </Button>
                <Button 
                    type="button" 
                    onClick={onCapture} 
                    disabled={isLoading || !hasCameraPermission} 
                    className="bg-primary/90 hover:bg-primary/80 h-9 px-8"
                >
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Camera className="mr-2 h-4 w-4" />}
                    Tomar Foto
                </Button>
            </CardFooter>
        </Card>
    );
}
