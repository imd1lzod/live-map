import { Route, Routes } from "react-router"
import Login from "./pages/Login"
import Main from "./pages/Main"

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<Main/>}/>
      <Route path="/login" element={<Login/>}/>
    </Routes>
    </>
  )
}

export default App
