import ResponsiveAppBar from "./components/Navbar"
import Footer from "./components/Footer"
import { Outlet } from "react-router-dom"

import ScrollToTop from "./components/ScrollToTop"

function App() {
  return (
    <>
      <ScrollToTop />

      <ResponsiveAppBar />

      <Outlet />
        
      <Footer />
    </>
  )
}

export default App
