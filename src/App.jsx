import "./App.css"
import Home from "./Components/Home"
import Header from "./Components/Header"
import Product from "./Components/Product"
import { BrowserRouter, Routes, Route } from "react-router"
import Description from "./Components/descrpition"

const App = () => {
  return (
    <div className="Main_div">
      <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element = {<Home/>}/>
        <Route path="/product" element = {<Product/>}/>
        <Route path="/about" element = {<Description/>}/>
      </Routes>
      </BrowserRouter>
      
    </div>
  )

}

export default App