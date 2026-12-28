import Link from "next/link";
import { twMerge } from "tailwind-merge";
import { LinkButtonProps } from "../Type/ui/button.type";


const LinkButtons = ({ href, text, icon: Icon, iconPosition, rounded, download = false, variant ="primary",customStyle="" }: LinkButtonProps) => {
    // base Button
    const baseStyle = `px-4 py-2 font-medium text-[15px] ${rounded ? "rounded-full" : "rounded-lg"}  flex items-center justify-center gap-2 overflow-hidden text-primary border trasition-all duration-300 hover:scale-[1.03] active:scale-[0.98]`

    const variants = {
        primary: `bg-linear-to-r from-orange-500 to-amber-500 text-white shadow-orange-500/40 shadow-[3px_5px_15px] border-none`,
        outline: `bg-transparent text-primary border-primary hover:text-white hover:border-primary hover:bg-primary `
    }
    
    return (
        <Link download={download} href={href} className={twMerge(baseStyle,variants[variant],customStyle)}>
            {Icon && iconPosition === "left" && (<Icon className="w-5 h-5 z-10" />)
            }
            <span className="z-30">{text}</span>
            {Icon && iconPosition === "right" && (<Icon className="w-5 h-5 z-10" />)
            }
        </Link>
    )
}

export default LinkButtons