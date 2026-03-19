import Navbar from "./Navbar";
import HeaderTitle from "./HeaderTitle";

export const Header = () => {
  return (
    <header className=" w-full sticky top-0  z-50 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur">
      <HeaderTitle />

      {/* NAV */}
      <Navbar />
    </header>
  );
};
