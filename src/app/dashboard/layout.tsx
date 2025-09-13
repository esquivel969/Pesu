
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bell,
  Home,
  LineChart,
  Package2,
  Settings,
  Users,
  LogOut,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Percent,
  Film,
  Menu,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import NotificationItem from '@/components/dashboard/notification-item';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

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
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  const getInitials = (email: string | null | undefined) => {
    return email ? email.charAt(0).toUpperCase() : 'U';
  };

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[auto_1fr]">
       <aside className={cn(
        "hidden md:flex flex-col justify-between border-r bg-muted/40 transition-all duration-300",
        isSidebarCollapsed ? "w-20" : "w-64"
      )}>
        <div>
          <div className={cn(
            "flex h-14 items-center border-b px-4 lg:h-[60px]",
            isSidebarCollapsed ? "justify-center" : "justify-between"
          )}>
            <Link href="/" className={cn(
              "flex items-center gap-2 font-semibold",
              isSidebarCollapsed && "hidden"
            )}>
              <Package2 className="h-6 w-6" />
              <span className="">PesoPal</span>
            </Link>
            <Button variant="ghost" size="icon" onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}>
              {isSidebarCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
            </Button>
          </div>
          <nav className="flex-1">
             <TooltipProvider>
              <ul className="flex flex-col gap-2 p-2">
                {navItems.map((item) => (
                    <li key={item.label}>
                    <Tooltip>
                        <TooltipTrigger asChild>
                             <Link
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                                    pathname === item.href && "bg-muted text-primary",
                                    isSidebarCollapsed && "justify-center"
                                )}
                                >
                                <item.icon className="h-5 w-5" />
                                <span className={cn(isSidebarCollapsed && "hidden")}>{item.label}</span>
                            </Link>
                        </TooltipTrigger>
                        {isSidebarCollapsed && <TooltipContent side="right">{item.label}</TooltipContent>}
                    </Tooltip>
                    </li>
                ))}
              </ul>
            </TooltipProvider>
          </nav>
        </div>
        {!isSidebarCollapsed && (
             <div className="mt-auto p-4 border-t">
                <Card>
                    <CardHeader className="p-2 pt-0 md:p-4">
                    <CardTitle>Bono de Bienvenida</CardTitle>
                    <CardDescription>
                       Recibiste $10.000 ARS por crear tu cuenta.
                    </CardDescription>
                    </CardHeader>
                </Card>
            </div>
        )}
      </aside>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
           <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <nav className="grid gap-6 text-lg font-medium">
                <Link
                  href="/"
                  className="flex items-center gap-2 text-lg font-semibold mb-4"
                >
                  <Package2 className="h-6 w-6" />
                  <span>PesoPal</span>
                </Link>
                {navItems.map((item) => (
                   <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                        "flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground",
                        pathname === item.href && "bg-muted text-foreground"
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          <div className="w-full flex-1">
            {/* Optional: Add a search bar or other header content here */}
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                     <Bell className="h-5 w-5" />
                     <Badge className="absolute -top-1 -right-1 h-4 w-4 justify-center p-0 text-xs">
                        {notifications.length}
                     </Badge>
                     <span className="sr-only">Toggle notifications</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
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
                        <DropdownMenuItem onClick={() => router.push('/dashboard/settings')}>Configuración</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout}>Cerrar sesión</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )}

        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
