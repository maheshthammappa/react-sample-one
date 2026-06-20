import { ReactTyped } from "react-typed";

const Main = () => {
    return (
        <>
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center flex-col text-center">
        <h1 className="md:text-2xl text-2xl text-[#00df9a] p-2 ">GROWING WITH DATA ANALYTICS</h1>
        <h1 className="md:text-5xl text-4xl p-2 font-bold">Grow with Data.</h1>
        <p className="md:text-2xl text-1xl p-2 ">Fast, flexible financing for Saas DC2</p>

        <div className=" flex gap-2 md:text-2xl text-1xl text-gray-500 p-2  items-center">
            <p className=" md:text-2xl text-1xl text-gray-500 py-2 ">Moniter your data analytics to increase revenue for<ReactTyped strings={["B2B", "B2C", "Saas"]}
                typeSpeed= {200} 
                backSpeed={200} 
                showCursor={false}
                loop
                className="pl-2"
            /></p>
            
        </div>

        <button className="bg-[#00df9a]  px-6 md:px-15 py-3 my-4 rounded-lg cursor-pointer text-black hover:scale-105 duration-100">Get Started</button>
    </div>
    
    </>
    )
}
export default Main;