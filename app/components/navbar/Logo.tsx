import { Code } from "lucide-react"
import Link from "next/link"


const Logo = () => {
    return (
        <div>
            <Link href="#home" className="flex justify-center items-center  cursor-pointer  hover:scale-110 transition duration-120">
                <div className="flex items-center justify-center rounded-2xl bg-linear-to-r from-orange-500 to-amber-500 shadow-orange-500/40 shadow-[3px_5px_15px] p-2">
                    <Code className="text-white w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div className="font-bold bg-linear-to-br from-orange-500 to-amber-500 bg-clip-text text-transparent ml-2 text-[18px] sm:text-xl hidden xs:block">
                    Kat.Dev
                </div>

            </Link>
        </div>
    )
}

export default Logo