
'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

type Notification = {
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string;
};

type NotificationItemProps = {
  notification: Notification;
};

export default function NotificationItem({ notification }: NotificationItemProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="flex items-start gap-3 cursor-pointer">
           <div className="text-primary mt-1 flex-shrink-0 w-5 h-5">
            {React.cloneElement(notification.icon as React.ReactElement, { className: 'h-5 w-5' })}
          </div>
          <div className="flex-grow">
            <p className="font-semibold">{notification.title}</p>
            <p className="text-xs text-muted-foreground">{notification.description}</p>
          </div>
        </DropdownMenuItem>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-transparent p-0 border-none shadow-2xl rounded-2xl">
        <div className="p-1 bg-gradient-to-br from-primary via-accent to-primary/50 rounded-2xl bg-[length:200%_200%] animate-gradient-move">
          <div className="bg-card rounded-xl">
            <DialogHeader className="items-center text-center p-6 pb-4">
              <div className="p-3 bg-primary/10 rounded-full mb-2">
                {notification.icon}
              </div>
              <DialogTitle className="text-xl">{notification.title}</DialogTitle>
              <DialogDescription className="text-base text-muted-foreground pt-2">
                {notification.details}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="p-6 pt-4">
              <DialogClose asChild>
                <Button type="button" variant="secondary" className="w-full">
                  Cerrar
                </Button>
              </DialogClose>
            </DialogFooter>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
