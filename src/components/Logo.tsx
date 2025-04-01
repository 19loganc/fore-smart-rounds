
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  withText?: boolean;
}

const Logo = ({ className, size = 'md', withText = true }: LogoProps) => {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  };

  return (
    <div className={cn("flex items-center", className)}>
      <div className={cn("text-primary relative", sizeClasses[size])}>
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx="50" cy="50" r="46" fill="currentColor" opacity="0.2" />
          <circle cx="50" cy="50" r="42" fill="currentColor" opacity="0.4" />
          <circle cx="50" cy="50" r="38" fill="currentColor" opacity="0.6" />
          <circle cx="50" cy="50" r="32" fill="currentColor" opacity="0.8" />
          <path 
            d="M30,50 Q50,20 70,50 T30,50" 
            fill="none" 
            stroke="white" 
            strokeWidth="3" 
            strokeLinecap="round"
          />
        </svg>
      </div>
      {withText && <span className="text-2xl font-bold ml-2">Fore</span>}
    </div>
  );
};

export default Logo;
