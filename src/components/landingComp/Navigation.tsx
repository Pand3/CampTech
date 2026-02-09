// color: #294a1b {green} #f6f3e6 pale cream #142e2b
import { useState } from "react";
import { VscAccount } from "react-icons/vsc";
import { FaShoppingBasket } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { CiMenuBurger } from "react-icons/ci";

export default function SearchHeader() {
  const [search, setSearch] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  console.log(search);
  return (
    <header className="flex items-center justify-between px-4 shadow-md opacity-90 z-50 absolute top-0 left-0 w-full bg-linear-to-b from-black/70 to-transparent">
      {/*small menu screen logic  */}
      <button onClick={()=> setMenuOpen(!menuOpen)} className="hover:cursor-pointer"><CiMenuBurger className="w-6 h-6 text-white block md:hidden" /></button>
      {menuOpen && (
        <div onClick={() => setMenuOpen(!menuOpen)} className="fixed inset-0 bg-black/40 z-40 md:hidden"/>
      )}
      <div className={`fixed top-0 left-0 h-full w-sm bg-[#0f0f0f] shadow z-50 transition-transform duration-300 ${menuOpen ? "block md:hidden translate-x-0": "-translate-x-full"}`}>
        <nav className="flex flex-col gap-20 justify-center text-[#ffff] h-full text-center text-3xl">
          <a className="hover:cursor-pointer inline-block border-b-2 border-transparent hover:border-white transition duration-300">Home</a>
          <a className="hover:cursor-pointer inline-block border-b-2 border-transparent hover:border-white transition duration-300">Catagories</a>
          <a className="hover:cursor-pointer inline-block border-b-2 border-transparent hover:border-white transition duration-300">About</a>
          <a className="hover:cursor-pointer inline-block border-b-2 border-transparent hover:border-white transition duration-300">Contact</a>
        </nav>
      </div>
      <h1 className="text-white font-mono text-2xl md:absolute">
        CAMP<span className="text-[#71b852]">TECH</span>
      </h1>
      <nav className="md:flex gap-8 text-[#ffff] hidden">
        <a className="hover:cursor-pointer">Home</a>
        <a className="hover:cursor-pointer">Catagories</a>
        <a className="hover:cursor-pointer">About</a>
        <a className="hover:cursor-pointer">Contact</a>
      </nav>

      <div className="flex gap-7 relative">
        <span className={`flex items-center justify-end lg:absolute lg:-translate-x-15 lg:right-15 ${search ? "": ""}`}>
          <CiSearch onClick={()=> setSearch(!search)} className={`font-bold w-6 h-6 text-[#ffff] hover:cursor-pointer bold transition-transform duration-300 ${search ? "-translate-x-1":""}`} />
          <input type="text" placeholder="Search..." className={`text-white rounded outline-none transition-all duration-300 ${search ? "w-40 opacity-100": "w-0 opacity-0 pointer-events-none p-0 border-0"}`} />
        </span>
        <p>
          <VscAccount className="w-6 h-6 text-[#ffff] hover:cursor-pointer bold" />
        </p>
        <p>
          <FaShoppingBasket className="w-6 h-6 text-[#ffff] hover:cursor-pointer" />
        </p>
      </div>
    </header>
  );
}
