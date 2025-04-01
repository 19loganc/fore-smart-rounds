
import { Link } from "react-router-dom";
import { Home, Map, Flag, Trophy, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocation } from "react-router-dom";
import Logo from "./Logo";

const NavBar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/play", label: "Play", icon: Flag },
    { path: "/stats", label: "Stats", icon: Trophy },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t z-10">
      <div className="max-w-md mx-auto flex justify-between px-2">
        {navItems.map((item) => (
          <Link 
            key={item.path} 
            to={item.path}
            className={cn(
              "flex flex-col items-center py-3 px-4 text-xs transition-colors duration-200",
              currentPath === item.path 
                ? "text-primary" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon className="h-5 w-5 mb-1" />
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NavBar;
