import Link from "next/link";
import {type LucideIcon} from "lucide-react";



interface LinkButtonProps {
    href: string;
    text: string;
    icon?: LucideIcon;
    iconPosition?: "left" | "right";
    rounded?: boolean;
    download?: boolean;

    variant?: "primary" | "outline";
}


const LinkButton = ({ href, text,icon:Icon,iconPosition, rounded, download=false, variant = "primary" }: LinkButtonProps) => {
    const baseStyle = `relative px-6 py-3 font-medium ${rounded ? "rounded-full" : "rounded-lg"} inline-flex items-center justify-center gap-2 overflow-hidden text-primary border trasition-all duration-300 hover:scale-[1.02] active:scale-[0.98]`
    
    const variants = {
        primary:`bg-primary text-body`,
        outline:`bg-transparent text-primary border-primary hover:text-white hover:border-primary hover:bg-primary`
    }
    return (
        <Link download={download} href={href} className={`${baseStyle} ${variants[variant]}`}>
            {Icon && iconPosition === "left" && (<Icon className="w-5 h-5 z-10"/>)
            }
            <span className="z-30">{text}</span>
            {Icon && iconPosition === "right" && (<Icon className="w-5 h-5 z-10"/>)
            }
        </Link>
    )
}

export default LinkButton