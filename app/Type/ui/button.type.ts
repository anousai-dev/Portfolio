
import { type LucideIcon } from "lucide-react";



interface DownloadProps {
    download?: boolean;
}
interface IconProps {
    icon?: LucideIcon;
    iconPosition?: "left" | "right"
}

type ButtonVariant =  "primary" | "outline"



// Export__________________________________________________________

export interface LinkButtonProps extends DownloadProps,IconProps{
    href:string;
    text:string;
    rounded?:boolean;
    variant:ButtonVariant
}