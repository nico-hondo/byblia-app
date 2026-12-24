import { FaBookOpen } from "react-icons/fa";
import { IoSunnyOutline } from "react-icons/io5";

function Navbar() {
  return (
    <>
        <header className="relative w-full top-0 border-b border-gray-800 ">
            <nav className="flex flex-row justify-between items-center py-4 px-8">
                <div className="flex flex-row gap-4 items-center">
                    <div className="w-8 h-8 rounded-md bg-yellow-500 flex justify-center items-center">
                        <FaBookOpen className="text-sm text-black" />
                    </div>
                    <h1 className="text-xl text-gray-300 font-medium">Byblia Indonesia</h1>
                </div>
                <div className="flex flex-row gap-2 justify-center items-center">
                    <div className="w-20 h-10 flex flex-row gap-2 justify-center items-center bg-white/5 border border-gray-700 rounded-md cursor-pointer hover:bg-white/10 transition-all duration-300 ">
                        <IoSunnyOutline className="text-sm text-orange-400 hover:text-orange-500" />
                        <p className="text-gray-400 text-xs font-medium">Light</p>
                    </div>
                    <div className="w-18 h-10 flex justify-center items-center rounded-md cursor-pointer hover:bg-white/10 transition-all duration-300 ">
                        <p className="text-gray-400 text-xs font-medium">Docs</p>
                    </div>
                </div>
            </nav>
        </header>
    </>
  )
}

export default Navbar