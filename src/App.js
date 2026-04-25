import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import ReduxPage from './pages/ReduxPage'
import ToolkitPage from './pages/ToolkitPage'
import AsyncPage from './pages/AsyncPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
     <nav>
  <div className="nav-inner">
    <h2 className="glow">Redux Master</h2>

    <div className="nav-links">
      <Link to="/">Home</Link>
      <Link to="/redux">Redux</Link>
      <Link to="/toolkit">Toolkit</Link>
      <Link to="/async">Async</Link>
    </div>
  </div>
</nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/redux" element={<ReduxPage />} />
        <Route path="/toolkit" element={<ToolkitPage />} />
        <Route path="/async" element={<AsyncPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App