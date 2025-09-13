
'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Camera, CameraOff, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
// import { storage } from '@/lib/firebase';
// import { ref, uploadString, getDownloadURL } from 'firebase/storage';
// import type { StorageReference } from 'firebase/storage';


type Step4Props = {
    onNext: () => void;
    onBack: () => void;
};

export default function Step4FacialPhoto({ onNext, onBack }: Step4Props) {
    const { user } = useAuth();
    const { toast } = useToast();
    const [verificationState, setVerificationState] = useState<'idle' | 'starting' | 'streaming' | 'denied' | 'processing'>('idle');
    const [isImmersive, setIsImmersive] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const photoRef = useRef<HTMLCanvasElement>(null);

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
                await videoRef.current.play();
            }
            setIsImmersive(true);
            setVerificationState('streaming');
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

    const takePhoto = async () => {
        if (!videoRef.current || !photoRef.current || !user) {
             toast({
                variant: 'destructive',
                title: 'Error',
                description: 'No se pudo iniciar la cámara o no se encontró el usuario.',
            });
            return;
        }
        
        setVerificationState('processing');
        
        const video = videoRef.current;
        const photo = photoRef.current;
        photo.width = video.videoWidth;
        photo.height = video.videoHeight;
        const context = photo.getContext('2d');
        
        if (!context) {
            setVerificationState('streaming');
            toast({ variant: 'destructive', title: 'Error', description: 'No se pudo procesar la imagen.' });
            return;
        }

        context.translate(video.videoWidth, 0);
        context.scale(-1, 1);
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        
        stopCamera();
        
        // --- SIMULATION LOGIC ---
        setTimeout(() => {
            const dataUrl = photo.toDataURL('image/jpeg');
            console.log('Simulating facial photo upload for user:', user.uid);
            console.log('Photo data URL (first 50 chars):', dataUrl.substring(0, 50));

            toast({
                title: '¡Verificación facial exitosa! (Simulación)',
                description: 'Hemos confirmado tu identidad.',
            });
            
            setIsImmersive(false);
            onNext();
        }, 2000); // Simulate a 2-second processing time

        // --- REAL FIREBASE STORAGE LOGIC (Commented out) ---
        /*
        const dataUrl = photo.toDataURL('image/jpeg');
        const path = `verifications/${user.uid}/facial_photo.jpg`;
        const storageRef: StorageReference = ref(storage, path);
        
        try {
            await uploadString(storageRef, dataUrl, 'data_url');
            const downloadUrl = await getDownloadURL(storageRef);

            console.log('Facial photo uploaded:', downloadUrl);
            // Here you would typically save this URL to Firestore
            // await updateDoc(doc(db, "users", user.uid), { facialPhotoUrl: downloadUrl, verificationStatus: 'review' });

            toast({
                title: '¡Verificación facial exitosa!',
                description: 'Hemos confirmado tu identidad.',
            });
            onNext();
        } catch (error) {
            console.error("Error uploading facial photo:", error);
            toast({
                variant: 'destructive',
                title: 'Error al procesar la foto',
                description: 'No se pudo guardar tu foto. Intenta de nuevo.',
            });
            setVerificationState('streaming');
        } finally {
            setIsImmersive(false);
        }
        */
    };
    
    useEffect(() => {
        return () => stopCamera();
    }, [stopCamera]);

    const handleBackClick = () => {
        stopCamera();
        setIsImmersive(false);
        setVerificationState('idle');
        onBack();
    }

    const instruction = 'Centra tu rostro en el óvalo y presiona el botón para tomar la foto.';
    
    return (
        <>
            <Card className={cn("bg-card/80 backdrop-blur-sm border-white/20 text-card-foreground", isImmersive && "hidden")}>
                <CardHeader>
                    <CardTitle>Paso 4: Verificación por Foto</CardTitle>
                    <CardDescription>No pudimos verificar tu video. Por favor, tomemos una foto de tu rostro como alternativa.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col justify-center items-center gap-4">
                    <div className="w-full max-w-sm md:max-w-md aspect-[3/4] rounded-lg bg-black/50 overflow-hidden relative flex justify-center items-center">
                        
                        {verificationState === 'idle' && (
                            <div className="text-center text-muted-foreground p-4">
                                <AlertTriangle className="mx-auto h-12 w-12 text-yellow-500/80" />
                                <p className="mt-4 text-sm">Este método alternativo nos ayudará a confirmar tu identidad de forma segura.</p>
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
                        Reintentar con Video
                    </Button>
                    <Button 
                        type="button" 
                        onClick={startVerification}
                        disabled={verificationState !== 'idle' && verificationState !== 'denied'}
                        className="bg-primary/90 hover:bg-primary/80 h-9 px-8"
                    >
                        <Camera className="mr-2 h-4 w-4" />
                        Comenzar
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
                <canvas ref={photoRef} className="hidden" />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
                        <defs>
                            <mask id="oval-mask-photo">
                                <rect width="100" height="100" fill="white" />
                                <ellipse cx="50" cy="50" rx="30" ry="40" fill="black" />
                            </mask>
                        </defs>
                        <rect width="100" height="100" fill="rgba(0,0,0,0.7)" mask="url(#oval-mask-photo)" />
                        <ellipse cx="50" cy="50" rx="30" ry="40" fill="none" stroke="white" strokeWidth="0.5" />
                    </svg>
                </div>
                <div className="absolute top-10 text-white text-center p-8 z-10">
                    <h2 className="text-2xl font-semibold mb-4">{instruction}</h2>
                </div>
                 <div className="absolute bottom-10 z-10">
                    {verificationState === 'streaming' && (
                        <Button onClick={takePhoto} size="lg" className="rounded-full h-20 w-20 border-4 border-white/50 bg-white/30 hover:bg-white/50">
                            <Camera className="h-8 w-8 text-white" />
                        </Button>
                    )}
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
