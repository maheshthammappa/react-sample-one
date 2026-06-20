import image from "../assets/image.png"

const Analytics = () => {
    return (
        <div className="grid md:grid-cols-2 md:gap-15 justify-center items-center bg-white text-black min-h-[calc(100vh-64px)] md:px-15 px-4">
            <img src={image} alt="image" className=""/>
                <div className="md:text-start text-center">
                    <p className="uppercase font-bold text-[#00df9a] py-2">Data Analytics Dashboard</p>
                    <h1 className="text-xl font-bold py-2">Manage Data Analytics Centrally</h1>
                    <p className="py-2">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reiciendis dolores repellendus provident unde qui est eveniet dolore soluta delectus, incidunt eius expedita minus enim similique sed ipsa beatae modi maxime.</p>
                    <button className="bg-black text-[#00df9a] px-6 py-3 my-4 rounded-lg hover:scale-105 duration-100 cursor-pointer">Get Started</button>
                </div>
        </div>
    )
}

export default Analytics;