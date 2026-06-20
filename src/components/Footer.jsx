import { FaGithub, FaTwitter, FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";

const Footer = () => {
    return (
        <div className="grid md:grid-cols-5 p-5 px-10 md:gap-25 gap-5">
            <div className="col-span-2 py-2">
                <h1 className="text-[#00df9a] text-3xl">Hello User.</h1>
                <p className="font-light py-3">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptates quae tempore sed, quaerat asperiores maxime? Totam rerum accusamus fugit quisquam.</p>
                <div className="flex gap-5 py-2">
                    <FaGithub size={25} className="hover:scale-110 duration-200 cursor-pointer"/>
                    <FaInstagram size={25} className="hover:scale-110 duration-200 cursor-pointer"/>
                    <FaTwitter size={25} className="hover:scale-110 duration-200 cursor-pointer"/>
                    <FaFacebook size={25} className="hover:scale-110 duration-200 cursor-pointer"/>
                    <FaLinkedin size={25} className="hover:scale-110 duration-200 cursor-pointer"/>
                </div>
            </div>
            <div className="">
                <h1 className="text-gray-500 text-lg py-2">Solutions</h1>
                <p className="py-1 font-light">Analytics</p>
                <p className="py-1 font-light">Marketing</p>
                <p className="py-1 font-light">Commerce</p>
                <p className="py-1 font-light">Insights</p>
            </div>
            <div className="">
                <h1 className="text-gray-500 text-lg py-2">Support</h1>
                <p className="py-1 font-light">Pricing</p>
                <p className="py-1 font-light">Documentation</p>
                <p className="py-1 font-light">Guides</p>
                <p className="py-1 font-light">API Integration</p>
            </div>
            <div className="">
                <h1 className="text-gray-500 text-lg py-2">Company</h1>
                <p className="py-1 font-light">About</p>
                <p className="py-1 font-light">Blog</p>
                <p className="py-1 font-light">Jobs</p>
                <p className="py-1 font-light">Partners</p>
            </div>
        </div>
    )
}
export default Footer;