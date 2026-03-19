const Navbar = () => {
  return (
    <nav className="flex gap-2 lg:gap-6 px-4 sm:px-6 text-sm border-t border-gray-200 dark:border-gray-800 overflow-x-auto whitespace-nowrap">
      {["Audio Studio", "Image Lab", "Video Suite", "Text Tools"].map(
        (tab, i) => (
          <button
            key={tab}
            className={`py-2  border-b-2 ${
              i === 0
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            {tab}
          </button>
        ),
      )}
    </nav>
  );
};

export default Navbar;
