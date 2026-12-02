import Navbar from "./components/Navbar"
import HomePage from "./pages/HomePage"
import AboutPage from "./pages/AboutPage"
import ProjectPage from "./pages/ProjectsPage"
import Footer from "./components/Footer"

function App() {
  

  return (
    <>
      <Navbar />

      {/* Comment for now to create other pages 
       <HomePage /> */}

      {/* Comment for now to create other pages 
      <AboutPage /> */}
      
      <ProjectPage />

      <Footer />
    </>
  )
}

export default App
