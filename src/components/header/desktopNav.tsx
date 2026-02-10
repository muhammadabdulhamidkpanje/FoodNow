import { Link, useNavigate } from "@tanstack/react-router";
import clsx from "clsx";
import { HelpCircle, ShoppingBasket, ChevronDown, ChevronUp } from "lucide-react";
import React from "react";
import { useEffect, useState, useRef } from "react";


import SearchInput from "../search/search";

import CartCountBadge from "./cartcount";

import useClickOutside from "@/hooks/onClickOutSide";
import UserAvatar from "@/ui/avater";

function DesktopNav() {
  const [isFixed, setIsFixed] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"account" | "help" | null>(null);
  //const Navigate = useNavigate();

  const handleLogout = () => {
    // Implement logout logic here
    console.log("User logged out");
  };

  const isActive = (path: string) => {
    return window.location.pathname === path;
  }

  useEffect(() => {
    const onScroll = () => {
      setIsFixed(window.scrollY > 70);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={clsx(
        "w-full z-50 bg-white items-center transition-all duration-300 py-2",
        isFixed ? "fixed top-0 shadow-md" : "fixed top-4"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-16">
        <Link to="/" className="font-bold text-red-600 text-4xl">
          FoodNow
        </Link>

        <div className="w-[45%] flex items-center">
          <SearchInput />
        </div>

        <div className="flex items-center gap-6">
          <div className="flex gap-2 items-center">
            <Help 
              
              open={openDropdown === "help"} 
              onToggle={() => setOpenDropdown(openDropdown === "help" ? null : "help")} 
            />
            <Cart />
          </div>
        </div>

        <div>
          <UserAvatar 
  open={openDropdown === "account"} 
  onToggle={() => setOpenDropdown(openDropdown === "account" ? null : "account")}
  name="Muhammad Abdulhamid"
       />
  </div>
      </div>
    </nav>
  );
}

function Cart() {
  return (
    <Link to="/cart" className="text-gray-600 hover:text-red-600">
      <button className="group relative flex items-center gap-1 px-3 py-2 rounded border border-transparent hover:border-gray-400 hover:text-red-600 hover:bg-gray-100 transition">
        <ShoppingBasket className="w-6 h-6 text-gray-600 group-hover:text-red-600" />
        Cart
        <CartCountBadge />
      </button>
    </Link>
  );
}

function Help({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useClickOutside(containerRef as React.RefObject<HTMLDivElement>, () => open && onToggle());

  const dropdownContent = [
    { label: "About Us", to: "/about-us" },
    { label: "Contact Us", to: "/contact-us" },
    { label: "FAQ", to: "/faq" },
  ] as const;

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={onToggle}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="help-menu"
        className="relative flex items-center gap-1 px-3 py-2 rounded border border-transparent hover:border-gray-400 hover:bg-gray-100 hover:text-red-600 transition"
      >
        <HelpCircle className="w-6 h-6 text-gray-600 group-hover:text-red-600" />
        Help
        {open ? (
          <ChevronUp className="w-4 h-4 ml-1" />
        ) : (
          <ChevronDown className="w-4 h-4 ml-1" />
        )}
      </button>

      {open && (
        <div
          id="help-menu"
          role="menu"
          className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50"
        >
          {dropdownContent.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              role="menuitem"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-red-600 transition"
              onClick={onToggle}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default DesktopNav;