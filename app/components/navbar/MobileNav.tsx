import Link from "next/link";
import { navLink } from "./Navbar";
import LinkButtons from "@/app/ui/LinkButtons";
import { Mail } from "lucide-react";


interface MobileNavProps {
    navMenu: boolean;
}

const MobileNav = ({ navMenu }: MobileNavProps) => {
    return (

        <div className={`${navMenu ? "opacity-100 visible" : "opacity-0 invisible"} rounded-b-2xl overflow-hidden lg:hidden px-5 py-4 border-t dark:border-border/60 border-border/80 bg-white dark:bg-background text-body`}>
            {/* Overlay */}
            <div className={`flex flex-col gap-2`} >
                {
                    navLink.map((e, i) => (
                        <Link href={e.href} className="text-left p-3 rounded-xl hover:bg-surface/20 hover:text-primary font-semibold ">{e.lable}</Link>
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