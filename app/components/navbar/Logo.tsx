import { Code } from "lucide-react"
import Link from "next/link"


const Logo = () => {
    return (
        <div>
            <Link href="/home" className="flex justify-center items-center ml-6  cursor-pointer hover:scale-110 transition duration-120">
                <div className="flex items-center justify-center rounded-2xl bg-linear-to-br from-orange-500 to-amber-500 shadow-orange-500/30 shadow-[3px_5px_15px] p-2">
                    <Code className="text-white" />
                </div>
                <span className="font-bold bg-linear-to-br from-orange-500 to-amber-500 bg-clip-text text-transparent sm:block ml-2">
                    Kat.Dev
                </span>

            </Link>
        </div>
    )
}

export default Logo