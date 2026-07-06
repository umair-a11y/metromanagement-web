import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export function Logo({ className, iconOnly = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3 select-none", className)}>
      {/* Copper/Bronze Square with Dark Skyline Mark */}
      <div className="relative h-9 w-9 shrink-0 rounded-lg overflow-hidden bg-gradient-to-br from-[#d4af37] via-[#B9793E] to-[#7c4d22] shadow-[0_0_15px_rgba(185,121,62,0.25)] flex items-center justify-center border border-[#e5c158]/30">
        <svg
          viewBox="0 0 100 100"
          fill="currentColor"
          className="absolute bottom-0 w-[80%] h-[75%] text-[#14181F]"
        >
          {/* Futuristic geometric skyline layout inside the square */}
          <rect x="8" y="55" width="12" height="45" rx="1" />
          <rect x="24" y="35" width="12" height="65" rx="1" />
          <rect x="40" y="15" width="14" height="85" rx="1.5" />
          <rect x="58" y="40" width="12" height="60" rx="1" />
          <rect x="74" y="60" width="12" height="40" rx="1" />
        </svg>
      </div>

      {!iconOnly && (
        <div className="flex items-center">
          <span className="font-heading font-extrabold text-xl leading-none tracking-wider text-white">
            METRO
          </span>
          <span className="h-4 w-px bg-[#B9793E]/40 mx-2" />
          <span className="font-sans text-[10px] font-bold tracking-[0.25em] text-[#B9793E] leading-none uppercase">
            Management
          </span>
        </div>
      )}
    </div>
  );
}
