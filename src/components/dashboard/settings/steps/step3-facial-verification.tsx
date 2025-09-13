
'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Camera, CameraOff, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';

type Step3Props = {
    onNext: () => void;
    onBack: () => void;
};

const verificationSteps = [
    { instruction: 'Mantén tu rostro en el óvalo', duration: 3000 },
    { instruction: 'Gira tu cabeza a la izquierda', duration: 2500 },
    { instruction: 'Gira tu cabeza a la derecha', duration: 2500 },
    { instruction: 'Sonríe', duration: 2000 },
    { instruction: '¡Perfecto! Procesando...', duration: 3000 },
];

export default function Step3FacialVerification({ onNext, onBack }: Step3Props) {
    const { toast } = useToast();
    const [verificationState, setVerificationState] = useState<'idle' | 'starting' | 'countdown' | 'streaming' | 'denied' | 'processing'>('idle');
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [highlightOval, setHighlightOval] = useState(false);
    const [countdown, setCountdown] = useState(3);
    const [isImmersive, setIsImmersive] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const stopCamera = useCallback(() => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
    }, []);

    const startVerification = async () => {
        setVerificationState('starting');
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            setIsImmersive(true);
            setVerificationState('countdown');
        } catch (error) {
            console.error('Error accessing camera:', error);
            setVerificationState('denied');
            toast({
                variant: 'destructive',
                title: 'Acceso a la cámara denegado',
                description: 'Habilita los permisos de cámara en tu navegador para continuar.',
            });
        }
    };
    
    useEffect(() => {
        if (verificationState === 'countdown' && countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        } else if (verificationState === 'countdown' && countdown === 0) {
            setVerificationState('streaming');
        }
    }, [verificationState, countdown]);

    useEffect(() => {
        if (verificationState !== 'streaming') return;

        const step = verificationSteps[currentStepIndex];
        const timer = setTimeout(() => {
            if (currentStepIndex < verificationSteps.length - 1) {
                setCurrentStepIndex(currentStepIndex + 1);
                setHighlightOval(true);
                setTimeout(() => setHighlightOval(false), 500); 
            } else {
                setVerificationState('processing');
            }
        }, step.duration);

        return () => clearTimeout(timer);
    }, [verificationState, currentStepIndex]);
    
    useEffect(() => {
        if (verificationState === 'processing') {
            const processTimer = setTimeout(() => {
                stopCamera();
                toast({
                    variant: 'destructive',
                    title: 'No pudimos verificar tu video',
                    description: 'Por favor, intenta con una foto.',
                });
                onNext();
                setIsImmersive(false);
            }, verificationSteps[verificationSteps.length - 1].duration);

            return () => clearTimeout(processTimer);
        }
    }, [verificationState, onNext, stopCamera, toast]);

    useEffect(() => {
        return () => stopCamera();
    }, [stopCamera]);

    const handleBackClick = () => {
        stopCamera();
        setIsImmersive(false);
        setVerificationState('idle');
        onBack();
    }

    const instruction = verificationState === 'streaming' || verificationState === 'processing' 
        ? verificationSteps[currentStepIndex].instruction
        : 'Centra tu rostro en el óvalo y sigue las instrucciones.';
    
    return (
        <>
            <Card className={cn("bg-card/80 backdrop-blur-sm border-white/20 text-card-foreground", isImmersive && "hidden")}>
                <CardHeader>
                    <CardTitle>Paso 3: Verificación Facial por Video</CardTitle>
                    <CardDescription>{instruction}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col justify-center items-center gap-4">
                    <div className="w-[300px] h-[400px] md:w-[400px] md:h-[300px] rounded-lg bg-black/50 overflow-hidden relative flex justify-center items-center">
                        
                        {verificationState === 'idle' && (
                            <div className="text-center text-muted-foreground p-4">
                                <Sparkles className="mx-auto h-12 w-12 text-primary/50" />
                                <p className="mt-4 text-sm">La verificación por video nos ayuda a proteger tu cuenta contra el fraude.</p>
                            </div>
                        )}

                        {verificationState === 'denied' && (
                            <div className="w-full p-4">
                                <Alert variant="destructive">
                                    <CameraOff className="h-4 w-4" />
                                    <AlertTitle>Cámara no disponible</AlertTitle>
                                    <AlertDescription>
                                    No pudimos acceder a tu cámara. Por favor, verifica los permisos y vuelve a intentarlo.
                                    </AlertDescription>
                                </Alert>
                            </div>
                        )}

                        {(verificationState === 'starting') && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black/50">
                                <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                                <p className="mt-2 text-sm">Iniciando cámara...</p>
                            </div>
                        )}
                    </div>
                </CardContent>
                <CardFooter className="border-t border-white/10 px-6 py-4 flex justify-between items-center">
                    <Button type="button" variant="ghost" onClick={handleBackClick} disabled={verificationState !== 'idle' && verificationState !== 'denied'}>
                        Anterior
                    </Button>
                    {verificationState === 'idle' || verificationState === 'denied' ? (
                        <Button 
                            type="button" 
                            onClick={startVerification}
                            className="bg-primary/90 hover:bg-primary/80 h-9 px-8"
                        >
                            <Camera className="mr-2 h-4 w-4" />
                            Comenzar Verificación
                        </Button>
                    ) : (
                        <Button type="button" disabled className="bg-primary/90 hover:bg-primary/80 h-9 px-8">
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Verificando...
                        </Button>
                    )}
                </CardFooter>
            </Card>
            
            <div
                className={cn(
                    "fixed inset-0 z-50 flex-col items-center justify-center bg-black",
                    isImmersive ? "flex" : "hidden"
                )}
            >
                <video 
                    ref={videoRef} 
                    className="absolute inset-0 w-full h-full object-cover -scale-x-100"
                    autoPlay 
                    muted 
                    playsInline
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
                        <defs>
                            <mask id="oval-mask-immersive">
                                <rect width="100" height="100" fill="white" />
                                <ellipse cx="50" cy="50" rx="30" ry="40" fill="black" />
                            </mask>
                        </defs>
                        <rect width="100" height="100" fill="rgba(0,0,0,0.7)" mask="url(#oval-mask-immersive)" />
                        <ellipse cx="50" cy="50" rx="30" ry="40" fill="none" stroke={highlightOval ? 'hsl(var(--primary))' : 'white'} strokeWidth="0.5" className="transition-all duration-300" />
                    </svg>
                </div>
                <div className="relative text-white text-center p-8 z-10">
                    {verificationState === 'countdown' && (
                        <p className="text-8xl font-bold">{countdown > 0 ? countdown : '...'}</p>
                    )}
                    {(verificationState === 'streaming' || verificationState === 'processing') && (
                        <>
                            <h2 className="text-2xl font-semibold mb-4">{instruction}</h2>
                            {verificationState === 'processing' && (
                                <Loader2 className="h-10 w-10 animate-spin text-white mx-auto" />
                            )}
                        </>
                    )}
                </div>
            </div>
        </>
    );
}
