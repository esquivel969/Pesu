
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, UploadCloud } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { db } from '@/lib/firebase';
import { doc, updateDoc } from 'firebase/firestore';

type Step2Props = {
    onNext: () => void;
    onBack: () => void;
};

const FileUploadArea = ({ id, label, onFileChange, preview }: { id: string, label: string, onFileChange: (file: File) => void, preview: string | null }) => {
    return (
        <div className="w-full">
            <label htmlFor={id} className="block text-sm font-medium text-card-foreground mb-2">{label}</label>
            <div className="w-full h-40 border-2 border-dashed border-white/30 rounded-lg flex items-center justify-center relative cursor-pointer hover:border-primary transition-colors">
                {preview ? (
                     <Image src={preview} alt="Vista previa" fill className="object-contain rounded-lg p-2" />
                ) : (
                    <div className="text-center text-muted-foreground">
                        <UploadCloud className="mx-auto h-8 w-8" />
                        <p className="mt-2 text-sm">Arrastra o haz clic para subir</p>
                    </div>
                )}
                 <input 
                    id={id} 
                    type="file" 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                            onFileChange(e.target.files[0]);
                        }
                    }}
                />
            </div>
        </div>
    );
};

// Helper function to convert a File to a Base64 string
const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};


export default function Step2DocumentPhoto({ onNext, onBack }: Step2Props) {
    const { user } = useAuth();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [frontImage, setFrontImage] = useState<File | null>(null);
    const [backImage, setBackImage] = useState<File | null>(null);
    const [frontPreview, setFrontPreview] = useState<string | null>(null);
    const [backPreview, setBackPreview] = useState<string | null>(null);

    const handleFileChange = (file: File, side: 'front' | 'back') => {
        if (side === 'front') {
            setFrontImage(file);
            setFrontPreview(URL.createObjectURL(file));
        } else {
            setBackImage(file);
            setBackPreview(URL.createObjectURL(file));
        }
    };

    async function onSubmit() {
        if (!frontImage || !backImage || !user) {
            toast({
                variant: 'destructive',
                title: 'Faltan datos',
                description: 'Por favor, sube ambas imágenes de tu documento.',
            });
            return;
        }

        setIsLoading(true);

        try {
            const frontBase64Promise = fileToBase64(frontImage);
            const backBase64Promise = fileToBase64(backImage);

            const [frontB64, backB64] = await Promise.all([frontBase64Promise, backBase64Promise]);
            
            const userDocRef = doc(db, "users", user.uid);
            await updateDoc(userDocRef, {
                documentFrontBase64: frontB64,
                documentBackBase64: backB64,
                verificationStatus: 'pending_photo'
            });

            toast({
                title: 'Documentos guardados',
                description: 'Hemos guardado tus documentos de forma segura en la base de datos.',
            });

            onNext();

        } catch (error) {
            console.error("Error saving documents to Firestore:", error);
            const errorMessage = (error instanceof Error && error.message.includes('size'))
                ? 'Una de las imágenes es demasiado grande. Intenta con archivos más pequeños.'
                : 'No se pudieron guardar tus archivos. Por favor, intenta de nuevo.';
            
            toast({
                variant: 'destructive',
                title: 'Error al guardar documentos',
                description: errorMessage,
            });
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Card className="bg-card/80 backdrop-blur-sm border-white/20 text-card-foreground">
            <CardHeader>
                <CardTitle>Paso 2: Foto de tu Documento</CardTitle>
                <CardDescription>Sube una foto clara del frente y del dorso de tu DNI.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FileUploadArea 
                        id="front-doc"
                        label="Frente del Documento"
                        onFileChange={(file) => handleFileChange(file, 'front')}
                        preview={frontPreview}
                    />
                    <FileUploadArea 
                        id="back-doc"
                        label="Dorso del Documento"
                        onFileChange={(file) => handleFileChange(file, 'back')}
                        preview={backPreview}
                    />
                </div>
            </CardContent>
            <CardFooter className="border-t border-white/10 px-6 py-4 flex justify-between">
                 <Button type="button" variant="ghost" onClick={onBack} disabled={isLoading}>
                    Anterior
                </Button>
                <Button type="button" onClick={onSubmit} disabled={isLoading || !frontImage || !backImage} className="bg-primary/90 hover:bg-primary/80 h-9 px-8">
                     {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Siguiente
                </Button>
            </CardFooter>
        </Card>
    );
}

