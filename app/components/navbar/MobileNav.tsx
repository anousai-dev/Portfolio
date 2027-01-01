import Link from "next/link";
import { navLink } from "./Navbar";
import LinkButtons from "@/app/ui/LinkButtons";
import { Mail } from "lucide-react";


interface MobileNavProps {
    navMenu: boolean;
    scrolled: boolean;
}

const MobileNav = ({ navMenu , scrolled }: MobileNavProps) => {
    return (

        <div className={`${navMenu ? "opacity-100 visible" : "opacity-0 invisible"} rounded-b-2xl overflow-hidden lg:hidden px-5 py-4 border-t ${scrolled ? " border-border/60 " : " border-gray-200 dark:border-gray-800 "} text-body`}>
            {/* Overlay */}
            <div className={`flex flex-col gap-2 bg `} >
                {
                    navLink.map((e, i) => (
                        <Link href={e.href} className="text-left p-3 rounded-lg hover:bg-surface/30 hover:text-primary  font-semibold ">{e.lable}</Link>
                    ))
                }
            <div className="md:hidden block">
                <LinkButtons href="#" text="Hire Me" variant="primary" icon={Mail} iconPosition="left"  />
            </div>
            </div>
        </div>

    )
}

export default MobileNav