'use client';

import * as React from 'react';
import { useMediaQuery } from '../hooks/use-media-query';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
  DialogHeader,
  DialogFooter,
  DialogClose,
} from './dialog';
import {
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
  SheetHeader,
  SheetFooter,
  SheetClose,
} from './sheet';
import { Button } from './button';
import { cn } from '../utils/cn';

type SheetSide = 'top' | 'right' | 'bottom' | 'left';

type ResponsiveDialogContextValue = { isMobile: boolean; side: SheetSide };

const ResponsiveDialogContext = React.createContext<ResponsiveDialogContextValue>({
  isMobile: false,
  side: 'bottom',
});

/** يقرأ حالة الموبايل من جوه أي مكوّن من عيلة ResponsiveDialog */
export function useResponsiveDialog() {
  return React.useContext(ResponsiveDialogContext);
}

const contentWidth = {
  sm: 'sm:max-w-sm',
  md: 'sm:max-w-md',
  lg: 'sm:max-w-lg',
} as const;

export function ResponsiveDialog({
  isMobile,
  mobileSide = 'bottom',
  breakpoint = '(max-width: 639px)',
  onOpenChange,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  /** تجاوز قرار الشاشة: مرر true/false لو عايز تتحكم يدويًا */
  isMobile?: boolean;
  /** Sheet يطلع من أين على الموبايل — افتراضيًا من تحت */
  mobileSide?: SheetSide;
  /** استعلام CSS اللي يحدد «موبايل» — افتراضيًا حد breakpoin الـ Tailwind sm */
  breakpoint?: string;
}) {
  const matches = useMediaQuery(breakpoint); // <640px = mobile
  const mobile = isMobile ?? matches;
  const [mounted, setMounted] = React.useState(false);

  // أول render على السيرفر لازم يكون ثابت (dialog) عشان م يحصل hydration mismatch
  React.useEffect(() => setMounted(true), []);

  return (
    <ResponsiveDialogContext.Provider
      value={{ isMobile: mounted ? mobile : false, side: mobileSide }}
    >
      <Dialog {...props} onOpenChange={onOpenChange} />
    </ResponsiveDialogContext.Provider>
  );
}

export function ResponsiveDialogTrigger({
  asChild = false,
  ...props
}: React.ComponentProps<typeof DialogTrigger>) {
  const { isMobile } = useResponsiveDialog();
  const Comp = isMobile ? SheetTrigger : DialogTrigger;
  return <Comp asChild={asChild} {...props} />;
}

export function ResponsiveDialogContent({
  className,
  children,
  width = 'sm',
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof DialogContent> & {
  /** عرض الـ Dialog على الشاشات الكبيرة — لازم من هنا لأن الـ Sheet بياخد العرض كله */
  width?: 'sm' | 'md' | 'lg';
}) {
  const { isMobile, side } = useResponsiveDialog();

  if (isMobile) {
    return (
      <SheetContent side={side} showCloseButton={showCloseButton} className={className} {...props}>
        {children}
      </SheetContent>
    );
  }

  return (
    <DialogContent
      showCloseButton={showCloseButton}
      className={cn(contentWidth[width], className)}
      {...props}
    >
      {children}
    </DialogContent>
  );
}

export function ResponsiveDialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  const { isMobile } = useResponsiveDialog();
  return isMobile ? (
    <SheetHeader className={className} {...props} />
  ) : (
    <DialogHeader className={className} {...props} />
  );
}

export function ResponsiveDialogFooter({
  className,
  children,
  showCloseButton = false,
  ...props
}: React.ComponentProps<'div'> & { showCloseButton?: boolean }) {
  const { isMobile } = useResponsiveDialog();

  if (isMobile) {
    return (
      <SheetFooter className={className} {...props}>
        {children}
        {showCloseButton && (
          <ResponsiveDialogClose asChild>
            <Button variant="outline">Close</Button>
          </ResponsiveDialogClose>
        )}
      </SheetFooter>
    );
  }

  return (
    <DialogFooter showCloseButton={showCloseButton} className={className} {...props}>
      {children}
    </DialogFooter>
  );
}

export function ResponsiveDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogTitle>) {
  const { isMobile } = useResponsiveDialog();
  return isMobile ? (
    <SheetTitle className={className} {...props} />
  ) : (
    <DialogTitle className={className} {...props} />
  );
}

export function ResponsiveDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogDescription>) {
  const { isMobile } = useResponsiveDialog();
  return isMobile ? (
    <SheetDescription className={className} {...props} />
  ) : (
    <DialogDescription className={className} {...props} />
  );
}

export function ResponsiveDialogClose({
  asChild = false,
  ...props
}: React.ComponentProps<typeof DialogClose>) {
  const { isMobile } = useResponsiveDialog();
  const Comp = isMobile ? SheetClose : DialogClose;
  return <Comp asChild={asChild} {...props} />;
}
