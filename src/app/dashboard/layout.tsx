
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bell,
  Home,
  LineChart,
  Package2,
  Settings,
  CreditCard,
  Percent,
  Film,
  User,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/hooks/use-auth';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import NotificationItem from '@/components/dashboard/notification-item';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const navItems = [
    { href: '/dashboard', icon: Home, label: 'Resumen' },
    { href: '/dashboard/investments', icon: LineChart, label: 'Inversiones' },
    { href: '/dashboard/settings', icon: Settings, label: 'Configuración' },
];

const notifications = [
    {
        icon: <CreditCard className="h-8 w-8 text-primary" />,
        title: '¡Bono acreditado!',
        description: 'Hemos sumado $10.000 ARS a tu cuenta. ¡Disfrútalos!',
        details: 'Este bono de bienvenida es un regalo por unirte a la familia PesoPal. Puedes usarlo para lo que quieras: transferir, pagar servicios o empezar a invertir.'
    },
    {
        icon: <Percent className="h-8 w-8 text-primary" />,
        title: '30% de reintegro en COTO',
        description: 'Válido todos los martes del mes.',
        details: 'Aprovecha un 30% de reintegro en todas tus compras en supermercados COTO pagando con tu tarjeta PesoPal. Válido los días martes. Tope de reintegro: $5.000 ARS por mes.'
    },
    {
        icon: <Percent className="h-8 w-8 text-primary" />,
        title: '15% de descuento en YPF',
        description: 'Ahorrá en combustible los miércoles.',
        details: 'Cargá combustible en estaciones de servicio YPF los días miércoles y obtené un 15% de descuento en el acto. Tope de descuento: $3.000 ARS por carga.'
    },
    {
        icon: <Film className="h-8 w-8 text-primary" />,
        title: '2x1 en Cinemark',
        description: 'Disfrutá del mejor cine.',
        details: 'Comprá una entrada para cualquier función en Cinemark y te regalamos la segunda. Válido para funciones 2D y 3D todos los días.'
    },
]


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  const getInitials = (email: string | null | undefined) => {
    return email ? email.charAt(0).toUpperCase() : 'U';
  };

  return (
    <TooltipProvider>
      <div className="grid min-h-screen w-full md:grid-cols-[80px_1fr]">
        <aside className="hidden h-full flex-col border-r bg-background sm:flex">
          <div className="flex flex-col items-center gap-4 px-2 py-4">
            <Link
              href="/dashboard"
              className="group flex h-12 w-12 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground"
            >
              <Package2 className="h-6 w-6 transition-all group-hover:scale-110" />
              <span className="sr-only">PesoPal</span>
            </Link>
            <nav className="flex flex-col items-center gap-3">
              {navItems.map((item) => (
                <Tooltip key={item.label}>
                  <TooltipTrigger asChild>
                    <Link
                      href={item.href}
                      className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:text-foreground ${
                        pathname === item.href ? 'bg-muted text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      <item.icon className="h-5 w-5" />
                      <span className="sr-only">{item.label}</span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="right">{item.label}</TooltipContent>
                </Tooltip>
              ))}
            </nav>
          </div>
          <div className="mt-auto flex flex-col items-center gap-4 px-2 py-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative h-10 w-10">
                       <Bell className="h-5 w-5" />
                       <Badge className="absolute -top-1 -right-1 h-4 w-4 justify-center p-0 text-xs">
                          {notifications.length}
                       </Badge>
                       <span className="sr-only">Notificaciones</span>
                  </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="right" align="end" className="w-80">
                  <DropdownMenuLabel>Notificaciones</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                   {notifications.map((notification, index) => (
                      <NotificationItem key={index} notification={notification} />
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full h-10 w-10">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.photoURL || ''} alt={user.displayName || user.email || ''} />
                      <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
                    </Avatar>
                    <span className="sr-only">Menú de usuario</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent side="right" align="end">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.displayName || 'Usuario'}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push('/dashboard/settings')}>Configuración</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>Cerrar sesión</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </aside>
        <div className="flex flex-col">
          <header className="flex h-14 items-center justify-between gap-4 border-b bg-muted/40 px-4 sm:hidden">
            <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
              <Package2 className="h-6 w-6" />
              <span>PesoPal</span>
            </Link>
            {user && (
              <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                      <Button variant="secondary" size="icon" className="rounded-full">
                      <Avatar className="h-8 w-8">
                          <AvatarImage src={user.photoURL || ''} alt={user.displayName || user.email || ''} />
                          <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
                      </Avatar>
                      <span className="sr-only">Toggle user menu</span>
                      </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                      <DropdownMenuLabel>
                           <div className="flex flex-col space-y-1">
                              <p className="text-sm font-medium leading-none">
                              {user.displayName || 'Usuario'}
                              </p>
                              <p className="text-xs leading-none text-muted-foreground">
                              {user.email}
                              </p>
                          </div>
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => router.push('/dashboard')}>Resumen</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => router.push('/dashboard/investments')}>Inversiones</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => router.push('/dashboard/settings')}>Configuración</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout}>Cerrar sesión</DropdownMenuItem>
                  </DropdownMenuContent>
              </DropdownMenu>
            )}
          </header>
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
            {children}
          </main>
           {/* Mobile Bottom Nav */}
          <nav className="fixed bottom-0 left-0 right-0 z-10 border-t bg-background sm:hidden">
            <div className="grid h-16 grid-cols-4 items-center">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex flex-col items-center justify-center gap-1 text-xs transition-colors hover:text-foreground ${
                    pathname === item.href ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              ))}
               <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex flex-col items-center justify-center gap-1 text-xs text-muted-foreground">
                    <Bell className="h-5 w-5" />
                    <span>Avisos</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80 mb-2">
                    <DropdownMenuLabel>Notificaciones</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                     {notifications.map((notification, index) => (
                        <NotificationItem key={index} notification={notification} />
                    ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </nav>
        </div>
      </div>
    </TooltipProvider>
  );
}

  