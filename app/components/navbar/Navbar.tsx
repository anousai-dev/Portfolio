"use client"

import { useEffect, useState } from "react"
import { Code } from "lucide-react"
import Logo from "./Logo"
import { Download as IconDownload }  from "lucide-react";
import Link from "next/link"
import LinkButtons from "@/app/ui/LinkButtons"
const navLink = [
    { href: "#home", lable: "Home" },
    { href: "#about", lable: "About" },
    { href: "#skills", lable: "Skills" },
    { href: "#projects", lable: "Projects" },

]


const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    useEffect(() => {
        const headlescroll = () => {
            setScrolled(window.screenY > 40)
        }

        window.addEventListener("scroll", headlescroll)

        return () => window.removeEventListener("scroll", headlescroll)
    }, [])


    return (
        <nav className={`fixed top-0 left-0 w-full z-30 transition-all duration-300 ${scrolled ? "border-accent" : "border-none"}`}>
            <div className={`rounded-full shadow-[0px_3px_15px_#0003] w-[80%] lg:w-[75%] mx-auto h-16 flex items-center justify-between mt-5`}>
                {/* Logo Icon */}
                <Logo />
                {/* Menu */}
                <ul className={`flex items-center justify-center gap-2`}>
                    {
                        navLink.map((e, i) => (
                            <li key={i}>
                                <Link href={e.href} className="rounded-full px-6 py-2 cursor-pointer font-medium hover:text-primary hover:bg-orange-100 transition-all hover:scale-110">
                                    {e.lable}
                                </Link>
                            </li>
                        ))
                    }
                </ul>
                <div className="flex justify-center items-center">
                    <LinkButtons icon={IconDownload} iconPosition="left" text="Download CV" href="/documents/cv.pdf" variant="outline" download/>
                </div>
            </div>

        </nav>
    )
}

export default Navbar