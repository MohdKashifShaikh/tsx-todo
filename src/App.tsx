import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/home/Home"
// import Cart from "./pages/Cart"
import Todo from "./pages/Todo"

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route>
          <Route path="/" element={<Home/> }   />
          <Route path="/todos" element={<Todo /> }   />
          {/* <Route path="/cart" element={<Cart /> }   /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
