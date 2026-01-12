import Button from "../../ui/button/Button";
import UserProfile from "../header/navbar/UserProfile";

const SidebarFooter = () => {
  return (
    <div className="flex flex-col gap-2 px-6 pb-4">
      <Button />
      <Button />
      <UserProfile />
    </div>
  );
};

export default SidebarFooter;
