"use client"

import { useEffect, useState } from "react" 
import Logo from "./Logo"
import Link from "next/link"
import LinkButtons from "@/app/ui/LinkButtons"
import { Mail, Menu, X } from "lucide-react"
const navLink = [
    { href: "#home", lable: "Home" },
    { href: "#about", lable: "About" },
    { href: "#skills", lable: "Skills" },
    { href: "#projects", lable: "Projects" },

]


const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    const [navMenu,setNavMenu] = useState(false)
    useEffect(() => {
        const headlescroll = () => {
            setScrolled(window.screenY > 40)
        }

        window.addEventListener("scroll", headlescroll)

        return () => window.removeEventListener("scroll", headlescroll)
    }, [])


    return (
        <nav className={`fixed top-0 left-0 w-full z-30 transition-all duration-300  `}>
            <div className={`rounded-full px-5 shadow-[0px_3px_15px_#0003] w-[75%] mx-auto h-16 flex items-center justify-between mt-5 dark:border ${scrolled ? "border-accent" : "border-border/30"}`}>
                {/* Logo Icon */}
                <Logo />
                {/* Menu */}
                <ul className={`flex items-center justify-center gap-2 max-w-[50%]`}>
                    {
                        navLink.map((e, i) => (
                            <li key={i}>
                                <Link href={e.href} className="rounded-full px-6 lg:px-6 py-2 cursor-pointer font-medium hover:text-primary  hover:bg-orange-300/20 dark:hover:bg-orange-900/20 transition-all hover:scale-110 hidden lg:block">
                                    {e.lable}
                                </Link>
                            </li>
                        ))
                    }
                </ul>
                <div className="flex justify-center items-center gap-2">
                    <button className="btn-iconTogle">TH</button>
                    <button className="btn-iconTogle">Mode</button>
                    <div className="hidden md:block">
                        <LinkButtons href="#" text="Hire Me" variant="primary" icon={Mail} iconPosition="left" rounded/>
                    </div>
                    <button 
                    onClick={()=>{setNavMenu(!navMenu)}}
                    className="btn-iconTogle lg:hidden">
                        {
                           navMenu ?  <X/> : <Menu/>
                        }
                        
                    </button>
                </div>
            </div>

        </nav>
    )
}

export default Navbar