
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  withText?: boolean;
  isAppIcon?: boolean;
}

const Logo = ({ 
  className, 
  size = 'md', 
  withText = true,
  isAppIcon = false
}: LogoProps) => {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-20 w-20'
  };

  return (
    <div className={cn("flex items-center", className)}>
      <div className={cn("text-primary relative", sizeClasses[size], 
        isAppIcon && "rounded-xl overflow-hidden"
      )}>
        <img 
          src="/lovable-uploads/fa52da34-c22c-41c1-94e3-0159fc6ba6b5.png" 
          alt="Fore Logo" 
          className="w-full h-full object-contain"
        />
      </div>
      {withText && <span className="text-2xl font-bold ml-2 text-[#0a5028]">Fore</span>}
    </div>
  );
};

export default Logo;
