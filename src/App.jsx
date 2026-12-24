import { Route, Routes } from "react-router"
import LandingLayout from "./layouts/Landinglayout"

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingLayout />} />
      </Routes>
    </>
  )
}

export default App
