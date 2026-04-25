import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-4 sm:px-8 py-3 sm:py-4 bg-blue-500 text-white">
      <div className="logo cursor-pointer ">
        <h1 className="font-bold mask-r-from-neutral-600 text-xl sm:text-2xl text-red-500">MyPasswords</h1>
      </div>
      <div className="contain">
        <ul>
          <li className="flex gap-3 sm:gap-5 text-sm sm:text-base">
           <Link to="/">Home</Link>
            <Link to="/">About</Link>
           <Link to="https://github.com/muhammadusman2228">Contact Us</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};
export default Navbar;