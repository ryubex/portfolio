
import ResponsiveAppBar from "./components/Navbar"
import Footer from "./components/Footer"
import { Outlet } from "react-router-dom"

function App() {
  return (
    <>
      <ResponsiveAppBar />

      <Outlet />
        
      <Footer />
    </>
  )
}

export default App
