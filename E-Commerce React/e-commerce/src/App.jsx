import { Link, Outlet } from 'react-router-dom'
import './App.css'
import Nav from './Pages/Nav'
import Footer from './Pages/Footer'
import ScroolToTop from './Pages/ScroolToTop'
function App() {

  return (
    <>
    <ScroolToTop/>
      <nav>
        <Nav/>
      </nav>

      <main>
        <Outlet/>
      </main>
      <footer>
        <Footer/>
      </footer>
    </>
  )
}

export default App
