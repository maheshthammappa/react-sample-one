import { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";

const Navbar = () => {
    const [Nav, setNav] = useState(false);

    function handleNav() {
        setNav(!Nav);
    }

    return (
        <>
            <nav className="h-16 flex justify-between max-w-300 mx-auto p-5 items-center">
                <h1 className="text-2xl font-bold text-[#00df9a] cursor-pointer">Hello User.</h1>

                <ul className="hidden md:flex justify-around ">
                    <li className="pr-6 cursor-pointer hover:scale-105 duration-100 font-light">Home</li>
                    <li className="pr-6 cursor-pointer hover:scale-105 duration-100 font-light">Company</li>
                    <li className="pr-6 cursor-pointer hover:scale-105 duration-100 font-light">Resources</li>
                    <li className="pr-6 cursor-pointer hover:scale-105 duration-100 font-light">About</li>
                    <li className="pr-6 cursor-pointer hover:scale-105 duration-100 font-light">Contact</li>
                </ul>

                <div onClick={handleNav} className="md:hidden cursor-pointer">
                    { Nav ? <AiOutlineClose size={20} /> : <AiOutlineMenu size={20}/> }
                </div>
            </nav>
            <ul className={Nav ? "md:hidden" : "hidden"}>
                <li className="text-center py-2 border-y cursor-pointer font-light">Home</li>
                <li className="text-center py-2 border-b cursor-pointer font-light">Company</li>
                <li className="text-center py-2 border-b cursor-pointer font-light">Resources</li>
                <li className="text-center py-2 border-b cursor-pointer font-light">About</li>
                <li className="text-center py-2 border-b cursor-pointer font-light">Contact</li>
            </ul>
        </>
    )
}

export default Navbar;