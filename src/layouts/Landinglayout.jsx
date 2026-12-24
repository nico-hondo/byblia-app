import Navbar from "../components/navbar/Navbar"
import Sidebar from "../components/sidebar/Sidebar"
import Byblia from "../pages/content/Byblia"

function LandingLayout() {
  return (
    <div className="h-screen flex flex-col">
      <Navbar/>
      <div className="flex-1 min-h-0 grid grid-cols-5">
        <Sidebar/>
        <Byblia className="col-span-2"/>
      </div>
    </div>
  )
}

export default LandingLayout