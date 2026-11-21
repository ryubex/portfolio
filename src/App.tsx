import Navbar from "./components/Navbar"
import HomePage from "./pages/HomePage"
import AboutPage from "./pages/AboutPage"
import Footer from "./components/Footer"

function App() {
  

  return (
    <>
      <Navbar />

      {/* Comment for now to create other pages 
       <HomePage /> */}
      <AboutPage />
      
      <Footer />
    </>
  )
}

export default App
