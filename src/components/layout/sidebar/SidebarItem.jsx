import { NavLink } from "react-router-dom"

const SidebarItem = ({ label, to }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `
        px-4 py-1 pt-0.5 rounded-2xl text-center w-fit
        ${isActive ? "bg-zinc-700 font-semibold" : "hover:bg-zinc-800"}
        `
      }
    >
      {label}
    </NavLink>
  )
}

export default SidebarItem
