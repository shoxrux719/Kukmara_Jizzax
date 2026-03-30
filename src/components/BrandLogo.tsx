import { CookingPot } from 'lucide-react';
import { cn } from '@/lib/utils';

type BrandLogoProps = {
  variant?: 'inline' | 'stacked';
  className?: string;
};

const BrandLogo = ({ variant = 'inline', className }: BrandLogoProps) => {
  if (variant === 'stacked') {
    return (
      <div className={cn('inline-flex flex-col items-center', className)}>
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-md">
          <CookingPot size={36} strokeWidth={2.3} />
        </div>
        <div className="text-center leading-[0.9] font-display font-bold tracking-wider text-red-900">
          <div className="text-5xl sm:text-6xl md:text-7xl">KUKMARA</div>
          <div className="mt-2 text-4xl sm:text-5xl md:text-6xl">JIZZAX</div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-white shadow-sm">
        <CookingPot size={20} strokeWidth={2.25} />
      </div>
      <span className="font-display text-lg font-bold tracking-wide text-red-900 sm:text-xl">
        KUKMARA JIZZAX
      </span>
    </div>
  );
};

export default BrandLogo;
