import { Code, Download, MapPin, MoveRight } from "lucide-react"
import LinkButtons from "../ui/LinkButtons"


const HeroSection = () => {
    return (
        <section id='home' className="relative min-h-screen overflow-hidden flex items-center md:px-8">
            {/* <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl bg-primary"/> */}
            {/* Content */}
            <div className=" container  relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 justify-center items-center ">
                {/* leftside */}       
                <div className="space-y-6 flex flex-col lg:items-start lg:text-start text-center items-center ">
                    {/* status***** */}
                    <div className="px-4 py-2  bg-surface/40 border-orange-500/50 dark:border-orange-700 border rounded-full w-fit">
                        <div className="text-primary-dark font-medium text-sm">
                            Open to Opportunities
                        </div>
                    </div>
                    {/* Info */}
                    <div className="flex flex-col gap-2 items-center lg:items-start">
                        <h1 className="text-lg text-body/80">
                            Hi, I'm 👋
                        </h1>
                        <h2 className="font-medium bg-linear-to-br from-orange-500 to-amber-500 bg-clip-text text-transparent text-2xl w-fit ">
                            Kat
                        </h2>
                        <h3 className="text-xl text-heading/90 font-medium">
                            Junior Web Developer
                        </h3>
                    </div>
                    {/* Discription */}
                    <div className="text-body/80 max-w-xl leading-relaxed ">
                        Passionate about crafting beautiful & functional web experiences. 
                        Skilled in React, TypeScript & Node.js — fast learner, eager to grow
                    </div>
                    {/* detel mini */}
                    <div className="flex whitespace-nowrap gap-5">
                        <div className="flex items-center justify-center gap-1">
                            <MapPin width={15} height={15} className="text-orange-500"/>
                            <h1 className="text-body/80 text-[12px] md:text-sm">Bangkok, Thailand</h1>
                        </div>
                        <div className="flex items-center justify-center gap-1">
                            <Code width={15} height={15} className="text-orange-500"/>
                            <h1 className="text-body/80 text-[12px] md:text-sm">Self-Taught Developer</h1>
                        </div>
                    </div>
                    {/* Button link  */}
                    <div className="flex gap-3 items-center lg:justify-start justify-center flex-wrap ">
                        <div >
                            
                            <LinkButtons href="#"  icon={MoveRight} iconPosition="right" text="View Work" variant="primary" customStyle="py-4 px-10"/>
                        </div>
                        <div >
                            <LinkButtons href="#" icon={Download} iconPosition="left" text="Download CV" variant="outline" customStyle="py-4 px-10 "/>
                        </div>
                    </div>

                </div>
                

            </div>
        </section>
    )
}

export default HeroSection