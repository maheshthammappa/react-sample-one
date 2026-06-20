const Notify = () => {
    return (
        <div className="text-start md:p-20 px-6 py-15">
            <h1 className="md:text-3xl text-xl py-2 font-bold">Want tips & tricks to optimise your flow?</h1>
            <p className="py-2 text-gray-500">Signup to our newsletter and stay up to date </p>
            <div className="py-4 flex flex-col md:flex-row gap-5">
                <input className="w-full border-gray-500 border p-4 rounded-lg" type="text" placeholder="Enter your email"/>
                <button className="bg-[#00df9a] text-black md:w-50 py-2 cursor-pointer capitalize md:font-bold rounded-lg">notify me</button>
            </div>
            <p className="font-light py-2">We care about the protection of your data. Read our <a href="" className="py-2 text-[#00df9a]">Privacy policy</a></p>
        </div>
    )
}

export default Notify;