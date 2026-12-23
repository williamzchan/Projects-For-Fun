import Navbar from "./Components/Navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Calculator from "./Pages/Calculator/Calculator";
import Todolist from "./Pages/Todolist/Todolist";
import Pokecall from "./Pages/Pokemons/Pokecall";
import Login from "./Pages/Login/Login";
import Momentum from './Pages/Momentum/Momentum'

function App() {
  return (
    <div>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/todolist" element={<Todolist/>} />
          <Route path="/pokemons" element={<Pokecall/>} />
          <Route path="/login" element = {<Login/>} />
          <Route path="/momentum" element = {<Momentum/>} />
        </Routes>
      </div>
    </div>
  )
}

export default App
