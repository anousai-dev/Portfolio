"use client"

import { useEffect, useState } from "react"
import { Code } from "lucide-react"
import Logo from "./Logo"
const navLink = [
    { href: "#home", lable: "Home" },
    { href: "#about", lable: "about" },
    { href: "#skills", lable: "skills" },
    { href: "#projects", lable: "projects" },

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
                <Logo/>
                <ul className={`flex items-center justify-center gap-10 lg:gap-16 `}>
                        {
                            navLink.map((e, i) => (
                                <li key={i} >
                                    {e.lable}
                                </li>
                                
                            ))
                        }

                </ul>
                <div>Th,darkmode,hire</div>
            </div>

        </nav>
    )
}

export default Navbar