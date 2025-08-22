import { Button } from "@ui";
import { useState } from "react";
import { navBarButtons } from "@constants";
import { FaBars, FaTimes } from "react-icons/fa";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const navContent = navBarButtons.map((item, index) => (
    <Button
      key={index}
      value={item}
      classes={`text-base text-navColor ${
        item === "Home" ? "font-semibold" : ""
      }`}
    />
  ));

  const navContent1 = navBarButtons.map((item, index) => (
    <Button key={index} value={item} style="navbar" />
  ));
  return (
    <nav className="">
      <div className="flex items-center justify-between px-6 md:px-20 py-5">
        <div className="flex items-center gap-2">
          <img src="/webIcon.svg" alt="logo" className="h-6" />
          <span className="text-black-n text-2xl font-bold">Nextcent</span>
        </div>

        <div className="hidden md:flex items-center gap-10">{navContent}</div>

        <div className="hidden md:flex items-center gap-5">
          <Button value="Login" classes={"text-green-n text-sm"} />
          <Button
            value="Sign up"
            classes={"bg-green-n text-white text-sm rounded-md p-3 w-[100px]"}
          />
        </div>

        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden flex flex-col items-left p-4 gap-6 pb-6 bg-white shadow-md">
          {navContent1}
          <div className="flex flex-col gap-3">
            <Button value="Login" classes={"text-green-n"} />
            <Button
              value="Sign up"
              classes={"bg-green-n text-white text-sm rounded-md p-3 w-[100px]"}
            />
          </div>
        </div>
      )}
    </nav>
  );
}

export default NavBar;
