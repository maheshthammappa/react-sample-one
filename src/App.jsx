import Navbar from "./components/Navbar"
import Main from "./components/Main"
import Analytics from "./components/Analytics"
import Notify from "./components/Notify"
import Cards from "./components/Cards"
import Footer from "./components/Footer"

function App() {

  return (
    <>
      <div className="">
        <Navbar/>
        <Main />
        <Analytics />
        <Notify />
        <Cards />
        <Footer />
      </div>
    </>
  )
}

export default App
