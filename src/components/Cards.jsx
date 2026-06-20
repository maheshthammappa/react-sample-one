    const Cards = () => {
        return (
            <div className="min-h-[calc(100vh-64px)] bg-white text-black grid justify-around items-center md:grid-cols-3 md:gap-30 gap-5 p-10 md:px-20   ">
                <div className="text-center cursor-pointer rounded-xl p-5 shadow-2xl flex flex-col">
                    <h1 className="md:py-5 py-3 font-bold md:text-2xl text-xl">Single User</h1>
                    <h1 className="md:py-5 py-3 font-bold text-4xl">$149</h1>
                    <p className="md:py-3 py-2 border-b border-gray-200 w-full">500-GB Storage</p>
                    <p className="md:py-3 py-2 border-b border-gray-200 w-full">One User Allowed</p>
                    <p className="md:py-3 py-2 ">Send upto 2-GB</p>
                    <button className="mt-auto text-[#00df9a] bg-black cursor-pointer rounded-lg font-bold p-3 m-3">Start Trail</button>
                </div>

                <div className="text-center cursor-pointer rounded-xl p-5 shadow-2xl flex flex-col">
                    <h1 className="md:py-5 py-3 font-bold md:text-2xl text-xl">Double User</h1>
                    <h1 className="md:py-5 py-3 font-bold text-4xl">$249</h1>
                    <p className="md:py-3 py-2 border-b border-gray-200 w-full">2-TB Storage</p>
                    <p className="md:py-3 py-2 border-b border-gray-200 w-full">Two Users Allowed</p>
                    <p className="md:py-3 py-2">Send upto 10-GB</p>
                    <button className="mt-auto text-[#00df9a] bg-black cursor-pointer rounded-lg font-bold p-3 m-3">Start Trail</button>
                </div>

                <div className="text-center cursor-pointer rounded-xl p-5 shadow-2xl flex flex-col">
                    <h1 className="md:py-5 py-3 font-bold md:text-2xl text-xl bg-transparent">Multiple Users</h1>
                    <h1 className="md:py-5 py-3 font-bold text-4xl">$499</h1>
                    <p className="md:py-3 py-2 border-b border-gray-200 w-full">15-TB Storage</p>
                    <p className="md:py-3 py-2 border-b border-gray-200 w-full">Multiple Users Allowed</p>
                    <p className="md:py-3 py-2">Send upto 50-GB</p>
                    <button className="mt-auto text-[#00df9a] bg-black cursor-pointer rounded-lg font-bold p-3 m-3">Start Trail</button>
                </div>

            </div>
        )
    }

    export default Cards;