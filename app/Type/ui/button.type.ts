
import { type LucideIcon } from "lucide-react";



interface DownloadProps {
    download?: boolean;
}
interface IconProps {
    icon?: LucideIcon;
    iconPosition?: "left" | "right"
}

interface StyleCss {
    customStyle?:string;
    rounded?:boolean;
}


type ButtonVariant =  "primary" | "outline"



// Export__________________________________________________________

export interface LinkButtonProps extends DownloadProps,IconProps,StyleCss{
    href:string;
    text:string;
    variant:ButtonVariant;
}