import {HashRouter, Routes, Route} from 'react-router-dom'
import Home from "./pages/Home"
import Resume from "./pages/Resume"
import Work from "./pages/Work"
import AboutMe from "./pages/AboutMe"
import Header from "./components/Header"
import Footer from "./components/Footer"
import "./index.css"

function App() {
  return (
    <HashRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/work" element={<Work />} />
        <Route path="/about" element={<AboutMe />} />
      </Routes>
      <Footer />
    </HashRouter>
  )
}
export default App