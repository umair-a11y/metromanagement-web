import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center mx-auto px-4 sm:px-8">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            {/* Replace with actual logo later */}
            <div className="h-6 w-6 bg-primary rounded-sm hidden sm:block" />
            <span className="font-heading font-bold text-xl tracking-tight">METRO <span className="text-primary">MANAGEMENT</span></span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium hidden md:flex">
            <Link href="/townhouse-management" className="transition-colors hover:text-foreground/80 text-foreground/60">Townhouse Management</Link>
            <Link href="/services" className="transition-colors hover:text-foreground/80 text-foreground/60">Services</Link>
            <Link href="/technology" className="transition-colors hover:text-foreground/80 text-foreground/60">Technology</Link>
            <Link href="/pricing" className="transition-colors hover:text-foreground/80 text-foreground/60">Pricing</Link>
            <Link href="/about" className="transition-colors hover:text-foreground/80 text-foreground/60">About</Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Link href="/status-certificate" className="text-sm font-medium hover:underline mr-4 hidden sm:block">Status Certificate</Link>
          <Link href="/request-a-proposal" className={buttonVariants()}>
            Request a Proposal
          </Link>
        </div>
      </div>
    </header>
  );
}
