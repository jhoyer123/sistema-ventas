import { LuPanelLeftClose } from "react-icons/lu";

interface HeaderProps {
  openSidebar?: () => void;
}

const Header = ({ openSidebar }: HeaderProps) => {
  return (
    <div className="flex items-center gap-4">
      <button onClick={openSidebar} className="cursor-pointer">
        <LuPanelLeftClose className="w-8 h-8" />
      </button>
      <h2>Layout Header</h2>
    </div>
  );
};

export default Header;
