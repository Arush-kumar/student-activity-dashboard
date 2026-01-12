import { Route, Routes } from "react-router-dom"
import DashboardLayout from "./components/layout/DashboardLayout"
import Paper1 from "./pages/Paper1"
import Paper2 from "./pages/Paper2"
import Paper3 from "./pages/Paper3"
import Paper4 from "./pages/Paper4"

const App = () => {
  return (
  <div className="h-[92vh] w-full bg-zinc-950">
  <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route path="/paper1" element={<Paper1 />} />
          <Route path="/paper2" element={<Paper2 />} />
          <Route path="/paper3" element={<Paper3 />} />
          <Route path="/paper4" element={<Paper4 />} />
        </Route>
      </Routes>
  </div>
  )

}

// <div className="h-full w-full bg-zinc-950">
//   <DashboardLayout />
// </div>
export default App
