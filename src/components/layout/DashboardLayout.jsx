import Header from "./header/Header"
import MainSection from "./mainsection/MainSection"
import Sidebar from "./sidebar/Sidebar"

const DashboardLayout = () => {
  return (
    <>
      <Header/>
        <div className="h-full w-full flex">
        <Sidebar />
        <MainSection/>
      </div>
    </>
  )
}

export default DashboardLayout
