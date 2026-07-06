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
            <Link href="/services" className="transition-colors hover:text-foreground/80 text-foreground/60">Services</Link>
            <div className="relative group">
              <button className="flex items-center gap-1 transition-colors hover:text-foreground/80 text-foreground/60 focus:outline-none">
                Communities
                <svg className="h-4 w-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              <div className="absolute top-full left-0 mt-4 w-60 rounded-md border border-border bg-background shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                {/* Invisible bridge to prevent hover loss */}
                <div className="absolute -top-4 left-0 w-full h-4 bg-transparent" />
                <div className="p-2 flex flex-col gap-1 text-sm font-normal">
                  <Link href="/communities/high-rise" className="block p-2 hover:bg-muted rounded-sm transition-colors">High-Rise & Mid-Rise</Link>
                  <Link href="/communities/townhouse" className="block p-2 hover:bg-muted rounded-sm transition-colors">Townhouse</Link>
                  <Link href="/communities/low-rise-boutique" className="block p-2 hover:bg-muted rounded-sm transition-colors">Low-Rise & Boutique</Link>
                  <Link href="/communities/commercial-mixed-use" className="block p-2 hover:bg-muted rounded-sm transition-colors">Commercial & Mixed-Use</Link>
                </div>
              </div>
            </div>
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
