import { Code, Download, MapPin, MoveRight } from "lucide-react"
import LinkButtons from "../ui/LinkButtons"


const HeroSection = () => {
    return (
        <section id='home' className="relative min-h-screen overflow-hidden flex items-center lg:px-8">
            {/* <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl bg-primary"/> */}
            {/* Content */}
            <div className=" mx-auto w-full lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 justify-center items-center ">
                {/* leftside */}
                <div className="space-y-4 sm:space-y-6 flex flex-col order-2 lg:order-1 lg:items-start lg:text-start text-center items-center h-full ">
                    {/* status */}
                    <div className="flex gap-1 px-4 py-2  bg-surface/40 border-orange-500/50 dark:border-orange-700 border rounded-full w-fit">
                        {/* Status Ping */}
                        <div className=" relative inline-flex h-3 w-3 top-1 ">
                            <div className="animate-ping [animation-duration:2s] absolute inset-0.5 h-2 w-2 rounded-full bg-orange-400 opacity-75" />
                            <div className="absolute inset-0.5 h-2 w-2 rounded-full bg-orange-500" />
                        </div>
                        {/* tag badge */}
                        <div className="text-primary-dark font-medium text-sm">
                            Open to Opportunities
                        </div>
                    </div>
                    {/* Info */}
                    <div className="flex flex-col gap-1 sm:gap-2 items-center lg:items-start">
                        <h1 className="text-lg text-body/80 font-medium sm:text-xl">
                            Hi, I'm 👋
                        </h1>
                        <h2 className="font-medium bg-linear-to-br from-orange-500 to-amber-500 bg-clip-text text-transparent text-2xl w-fit ">
                            Kat Dev
                        </h2>
                        <h3 className="text-xl text-heading/90 font-medium">
                            Junior Web Developer
                        </h3>
                    </div>
                    {/* Discription */}
                    <div className="text-description text-[16px]  p-2 sm:p-0 max-w-xl  leading-relaxed  ">
                        Passionate about crafting beautiful & functional web experiences.
                        Skilled in React, TypeScript & Node.js — fast learner, eager to grow.
                    </div>
                    {/* detel mini */}
                    <div className="flex whitespace-nowrap gap-3 sm:gap-5">
                        <div className="flex items-center justify-center gap-1">
                            <MapPin width={15} height={15} className="text-orange-500" />
                            <h1 className="text-body/80 text-[12px] sm:text-sm ">Bangkok, Thailand</h1>
                        </div>
                        <div className="flex items-center justify-center gap-1">
                            <Code width={15} height={15} className="text-orange-500" />
                            <h1 className="text-body/80 text-[12px] md:text-sm">Self-Taught Developer</h1>
                        </div>
                    </div>
                    {/* Button link  */}
                    <div className="flex gap-3 items-center lg:justify-start justify-center flex-wrap select-none ">
                        <div >
                            <LinkButtons href="#" icon={MoveRight} iconPosition="right" text="View Work" variant="primary" customStyle="py-4 px-10" />
                        </div>
                        <div >
                            <LinkButtons href="#" icon={Download} iconPosition="left" text="Download CV" variant="outline" customStyle="py-4 px-8 " />
                        </div>
                    </div>

                </div>
                {/* Right Side */}
                <div className="flex justify-center lg:justify-end order-1 lg:order-2 select-none ">
                    <div className="relative w-80 h-80 sm:w-90 sm:h-90 md:w-100 md:h-100">
                        {/* Glow */}
                        <div className="absolute inset-0 rounded-full bg-linear-to-br from-orange-500 to-amber-400 blur-2xl opacity-25 scale-110" />
                        {/* Border animation */}
                        <div className=" absolute inset-0 w-80 h-80 sm:w-90 sm:h-90 md:w-100 md:h-100  rounded-full bg-transparent border-2 border-dashed border-surface/80 animate-spin [animation-duration:30s]" />
                        {/* Image Photo */}
                        <div className="relative inset-5 w-70 h-70 sm:w-80 sm:h-80 md:w-90 md:h-90  lg bg-background rounded-full border-4 border-white dark:border-gray-800 shadow-2xl shadow-orange-500/30 overflow-hidden ">
                            <img src="/Images/Esther.png" alt="Profile" className="w-full h-full object-cover object-top " />
                        </div>
                    </div>

                </div>

            </div>
        </section>
    )
}

export default HeroSection