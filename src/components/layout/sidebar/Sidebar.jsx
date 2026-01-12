import SidebarFooter from "./SidebarFooter"
import SidebarItems from "./SidebarItems"

const Sidebar = () => {
  return (
    <div className="w-[18vw] flex flex-col justify-between bg-zinc-900 text-xl text-white">
      <SidebarItems />
      <SidebarFooter />
    </div>
  )
}

export default Sidebar
