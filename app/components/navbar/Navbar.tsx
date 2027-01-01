"use client"

import { useEffect, useState } from "react"
import Logo from "./Logo"
import Link from "next/link"
import LinkButtons from "@/app/ui/LinkButtons"
import { Mail, Menu, Moon, Sun, X } from "lucide-react"
import MobileNav from "./MobileNav"

export const navLink = [
    { href: "#home", lable: "Home" },
    { href: "#about", lable: "About" },
    { href: "#skills", lable: "Skills" },
    { href: "#projects", lable: "Projects" },

]


const Navbar = () => {
    // Keep it for now

    const [scrolled, setScrolled] = useState(false)
    const [navMenu, setNavMenu] = useState(false)
    const [darkMode,setDarkMode] =useState(false)

    useEffect(() => {
        const headlescroll = () => {
            setScrolled(window.screenY > 40)
        }

        window.addEventListener("scroll", headlescroll)

        return () => window.removeEventListener("scroll", headlescroll)
    }, [])

    useEffect(()=>{
        document.documentElement.classList.toggle("dark",darkMode)
    },[darkMode])


    return (
        <>
            <nav className={`fixed top-0 left-0 w-full z-30 justify-center pt-4 sm:pt-5 px-2 select-none`}>
                <div className={`rounded-2xl lg:rounded-full transition-all duration-300 shadow-[0px_3px_15px_#0003] w-full sm:w-[90%] lg:w-[80%] mx-auto border ${scrolled ? "border-border/60 bg-background/80 backdrop-blur-xl shadow-lg" : "backdrop-blur-md bg-background/70 border-gray-200 dark:border-gray-800 "} `}>
                    <div className="flex justify-between items-center px-4 lg:px-6 py-3">
                        {/* Logo Icon */}
                        <Logo />
                        {/* Menu */}
                        <ul className={`flex items-center justify-center gap-2 max-w-[50%]`}>
                            {
                                navLink.map((e, i) => (
                                    <li key={i}>
                                        <Link href={e.href} className="rounded-full px-6 lg:px-6 py-2 cursor-pointer font-medium hover:text-primary  hover:bg-surface/20 transition-all hover:scale-110 hidden lg:block">
                                            {e.lable}
                                        </Link>
                                    </li>
                                ))
                            }
                        </ul>
                        {/* TH mode and DarkMode */}
                        <div className="flex justify-center items-center gap-2 max-w-[59%]">
                            <button className="btn-iconTogle">TH</button>
                            <button className="btn-iconTogle" onClick={()=>setDarkMode(!darkMode)}>{darkMode ? <Sun className="w-5 h-5"/> : <Moon className="w-5 h-5"/>}</button>
                            {/* Button Link Hire me */}
                            <div className="hidden md:block">
                                <LinkButtons href="#" text="Hire Me" variant="primary" icon={Mail} iconPosition="left" rounded />
                            </div>
                            {/* Menu Mobile */}
                            <button
                                onClick={() => { setNavMenu(!navMenu) }}
                                className="btn-iconTogle lg:hidden">
                                {
                                    navMenu ? <X /> : <Menu />
                                }

                            </button>
                        </div>
                    </div>
                    {
                        navMenu ? <div className={`overflow-hidden lg:hidden`}>
                        <MobileNav navMenu={navMenu} scrolled={scrolled} />
                    </div>  : ""
                    }
                                      
                    
                </div>

            </nav>

        </>

    )
}

export default Navbar