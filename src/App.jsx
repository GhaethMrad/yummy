import AboutUs from "./components/AboutUs"
import Chefs from "./components/Chefs"
import Header from "./components/Header"
import Hero from "./components/Hero"
import Menu from "./components/Menu"
import Stats from "./components/Stats"
import Footer from "./components/Footer"

function App() {
  return (
    <div className='App duration-500 dark:bg-[#111]'>
      <Header />
      <Hero />
      <AboutUs />
      <Stats />
      <Menu />
      <Chefs />
      <Footer />
    </div>
  )
}

export default App
