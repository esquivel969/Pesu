
'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Camera, CameraOff, Video, VideoOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';

type Step3Props = {
    onNext: () => void;
    onBack: () => void;
};

const PHP_UPLOAD_URL = 'https://pesoplus.webcindario.com/upload-facial-video.php';
const RECORDING_DURATION = 7000; // 7 segundos

export default function Step3FacialVerification({ onNext, onBack }: Step3Props) {
    const { user } = useAuth();
    const { toast } = useToast();
    const [verificationState, setVerificationState] = useState<'idle' | 'starting' | 'countdown' | 'recording' | 'processing' | 'denied'>('idle');
    const [countdown, setCountdown] = useState(3);
    const [isImmersive, setIsImmersive] = useState(false);
    
    const videoRef = useRef<HTMLVideoElement>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const recordedChunksRef = useRef<Blob[]>([]);

    const stopCamera = useCallback(() => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
            mediaRecorderRef.current.stop();
        }
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
    }, []);

    const startVerification = async () => {
        setCountdown(3);
        setVerificationState('starting');
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                await videoRef.current.play();
            }
            
            mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'video/webm' });
            recordedChunksRef.current = [];

            mediaRecorderRef.current.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    recordedChunksRef.current.push(event.data);
                }
            };

            mediaRecorderRef.current.onstop = async () => {
                setVerificationState('processing');
                const videoBlob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
                
                if (!user) {
                    toast({ variant: 'destructive', title: 'Error de autenticación', description: 'No se pudo encontrar el usuario.' });
                    setVerificationState('idle');
                    setIsImmersive(false);
                    return;
                }

                if (PHP_UPLOAD_URL.includes('your-hosting-provider.com')) {
                    toast({
                        variant: 'destructive',
                        title: 'Configuración Requerida',
                        description: 'Por favor, actualiza la URL del script PHP en el código del componente.',
                        duration: 5000,
                    });
                    setIsImmersive(false);
                    setVerificationState('idle');
                    return;
                }

                const formData = new FormData();
                formData.append('userId', user.uid);
                formData.append('facialVideo', videoBlob, 'facial_video.webm');

                try {
                    const response = await fetch(PHP_UPLOAD_URL, {
                        method: 'POST',
                        body: formData,
                    });

                    if (!response.ok) {
                        const errorData = await response.json().catch(() => ({ message: 'Error desconocido del servidor.' }));
                        throw new Error(errorData.message || `Error del servidor: ${response.statusText}`);
                    }
                    
                    toast({ title: 'Video subido con éxito', description: 'Tu video ha sido guardado de forma segura.' });
                    onNext();

                } catch (error) {
                    const errorMessage = error instanceof Error ? error.message : 'No se pudo subir tu video. Por favor, intenta de nuevo.';
                    toast({ variant: 'destructive', title: 'Error al subir video', description: errorMessage });
                } finally {
                    setIsImmersive(false);
                    setVerificationState('idle');
                }
            };
            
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
        let timer: NodeJS.Timeout;
        if (verificationState === 'countdown' && countdown > 0) {
            timer = setTimeout(() => setCountdown(countdown - 1), 1000);
        } else if (verificationState === 'countdown' && countdown === 0) {
            setVerificationState('recording');
        }
        return () => clearTimeout(timer);
    }, [verificationState, countdown]);

    useEffect(() => {
        let recordingTimer: NodeJS.Timeout;
        if (verificationState === 'recording') {
            mediaRecorderRef.current?.start();
            recordingTimer = setTimeout(() => {
                if (mediaRecorderRef.current?.state === 'recording') {
                    mediaRecorderRef.current.stop();
                }
            }, RECORDING_DURATION);
        }
        return () => clearTimeout(recordingTimer);
    }, [verificationState]);

    useEffect(() => {
        return () => stopCamera();
    }, [stopCamera]);

    const handleBackClick = () => {
        stopCamera();
        setIsImmersive(false);
        setVerificationState('idle');
        onBack();
    }
    
    const getInstruction = () => {
        switch (verificationState) {
            case 'recording':
                return 'Grabando... Mira lentamente hacia tu hombro derecho y luego hacia el izquierdo.';
            case 'processing':
                return 'Procesando video...';
            case 'countdown':
                 return `Prepárate para grabar... ${countdown > 0 ? countdown : ''}`;
            default:
                return 'Centra tu rostro en el óvalo y sigue las instrucciones.';
        }
    }

    return (
        <>
            <Card className={cn("bg-card/80 backdrop-blur-sm border-white/20 text-card-foreground", isImmersive && "hidden")}>
                <CardHeader>
                    <CardTitle>Paso 3: Verificación Facial por Video</CardTitle>
                    <CardDescription>Grabaremos un video corto para confirmar tu identidad. Este proceso es automático y dura 7 segundos.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col justify-center items-center gap-4">
                     <div className="w-full max-w-sm md:max-w-md aspect-[3/4] rounded-lg bg-black/50 overflow-hidden relative flex justify-center items-center">
                        
                        {verificationState === 'idle' && (
                            <div className="text-center text-muted-foreground p-4">
                                <Video className="mx-auto h-12 w-12 text-primary/50" />
                                <p className="mt-4 text-sm">La verificación por video nos ayuda a proteger tu cuenta contra el fraude.</p>
                            </div>
                        )}

                        {verificationState === 'denied' && (
                            <div className="w-full p-4">
                                <Alert variant="destructive">
                                    <VideoOff className="h-4 w-4" />
                                    <AlertTitle>Cámara no disponible</AlertTitle>
                                    <AlertDescription>
                                    No pudimos acceder a tu cámara. Por favor, verifica los permisos y vuelve a intentarlo.
                                    </AlertDescription>
                                </Alert>
                            </div>
                        )}

                        {(verificationState === 'starting') && (
                            <div className="text-center">
                                <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                                <p className="mt-2 text-sm text-muted-foreground">Iniciando cámara...</p>
                            </div>
                        )}
                    </div>
                </CardContent>
                <CardFooter className="border-t border-white/10 px-6 py-4 flex justify-between items-center">
                    <Button type="button" variant="ghost" onClick={handleBackClick} disabled={verificationState !== 'idle' && verificationState !== 'denied'}>
                        Anterior
                    </Button>
                    <Button 
                        type="button" 
                        onClick={startVerification}
                        disabled={verificationState !== 'idle' && verificationState !== 'denied'}
                        className="bg-primary/90 hover:bg-primary/80 h-9 px-8"
                    >
                        <Camera className="mr-2 h-4 w-4" />
                        Comenzar Verificación
                    </Button>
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
                        <ellipse cx="50" cy="50" rx="30" ry="40" fill="none" stroke={'white'} strokeWidth="0.5" />
                    </svg>
                </div>
                <div className="absolute top-10 text-white text-center p-8 z-10">
                     <h2 className="text-2xl font-semibold mb-4">{getInstruction()}</h2>
                </div>
                <div className="absolute top-8 left-8 z-10">
                     {verificationState === 'recording' && (
                        <div className="flex items-center gap-2">
                           <div className="h-4 w-4 rounded-full bg-red-500 animate-pulse"></div>
                           <span className="text-red-500 font-semibold">REC</span>
                        </div>
                     )}
                </div>
                 <div className="absolute bottom-10 z-10">
                     {verificationState === 'processing' && (
                        <div className="text-white text-center">
                            <Loader2 className="h-10 w-10 animate-spin mx-auto" />
                            <p className="mt-2">Procesando...</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
