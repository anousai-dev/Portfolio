import { Code, MapPin } from "lucide-react"
import LinkButtons from "../ui/LinkButtons"


const HeroSection = () => {
    return (
        <section id='home' className="relative min-h-screen overflow-hidden flex items-center pt-30 py-10">
            {/* <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl bg-primary"/> */}
            {/* Content */}
            <div className="relative z-10 w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                {/* leftside */}
                <div className="space-y-3">
                    {/* status */}
                    <div>
                        <div>
                            Open to Opportunities
                        </div>
                    </div>
                    {/* Info */}
                    <div>
                        <h1>
                            Hi, I'm 👋
                        </h1>
                        <h2>
                            Kat
                        </h2>
                        <h3>
                            Junior Web Developer
                        </h3>
                    </div>
                    {/* Discription */}
                    <span>
                        Passionate about crafting beautiful & functional web experiences. Skilled in React, TypeScript & Node.js — fast learner, eager to grow
                    </span>
                    {/* detel mini */}
                    <div className="flex gap-5">
                        <div className="flex">
                            <MapPin />
                            <h1>Bangkok, Thailand</h1>
                        </div>
                        <div className="flex">
                            <Code />
                            <h1>Self-Taught Developer</h1>
                        </div>
                    </div>
                    {/* Button link  */}
                    <div className="flex gap-3 ">
                        <div>
                            <LinkButtons href="#" text="View Work" variant="primary"/>
                        </div>
                        <div>
                            <LinkButtons href="#" text="View Work" variant="outline" />
                        </div>
                    </div>

                </div>

            </div>
        </section>
    )
}

export default HeroSection