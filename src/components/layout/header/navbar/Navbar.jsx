import Logo from "./Logo"
import UserProfile from "./UserProfile"

const Navbar = () => {
  return (
    <>
      <div className=" w-full flex justify-between items-center py-1 px-4 bg-zinc-950 text-white shadow-md rounded">
        
        <Logo />
        <UserProfile />
      </div>
    </>
  )
}

export default Navbar
