import { Link } from "@tanstack/react-router";
import { ChevronDown, ChevronUp, User, Settings, Package, Mail, Heart, LogOut } from "lucide-react";
import React, { useRef } from "react";

import useClickOutside from "@/hooks/onClickOutSide";

interface UserAvatarProps {
  name?: string;
  imageUrl?: string | null;
  open?: boolean;
  onToggle?: () => void;
  onLogoutClick?: () => void;
}

export default function UserAvatar({ 
  name = "Guest User", 
  imageUrl, 
  open = false, 
  onToggle,
  onLogoutClick
}: UserAvatarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useClickOutside(containerRef as React.RefObject<HTMLDivElement>, () => open && onToggle?.());

  const initials = name
    .split(" ")
    .map(n => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const firstName = name.split(" ")[0];

  return (
    <div ref={containerRef} className="relative flex items-center">
      <button
        onClick={onToggle}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="user-menu"
        className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-red-500"
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-9 h-9 rounded-full object-cover border-2 border-gray-200"
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-red-500 text-white flex items-center justify-center text-sm font-medium">
            {initials}
          </div>
        )}
        <span className="text-gray-700 font-medium">Hi, {firstName}</span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-gray-600" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-600" />
        )}
      </button>

      {open && (
        <ul
          id="user-menu"
          role="menu"
          className="absolute right-0 top-full mt-2 w-52 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50"
        >
          <li role="none">
            <Link 
              to="/profile"
              role="menuitem"
              onClick={onToggle}
              className="w-full px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-red-600 transition flex items-center gap-3"
            >
              <User className="w-4 h-4" />
              Profile
            </Link>
          </li>
          <li role="none">
            <Link 
              to="/orders"
              role="menuitem"
              onClick={onToggle}
              className="w-full px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-red-600 transition flex items-center gap-3"
            >
              <Package className="w-4 h-4" />
              My Orders
            </Link>
          </li>
          <li role="none">
            <Link 
              to="/inbox"
              role="menuitem"
              onClick={onToggle}
              className="w-full px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-red-600 transition flex items-center gap-3"
            >
              <Mail className="w-4 h-4" />
              Inbox
            </Link>
          </li>
          <li role="none">
            <Link 
              to="/wishlist"
              role="menuitem"
              onClick={onToggle}
              className="w-full px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-red-600 transition flex items-center gap-3"
            >
              <Heart className="w-4 h-4" />
              Wishlist
            </Link>
          </li>
          <li role="none">
            <Link 
              to="/settings"
              role="menuitem"
              onClick={onToggle}
              className="w-full px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-red-600 transition flex items-center gap-3"
            >
              <Settings className="w-4 h-4" />
              Settings
            </Link>
          </li>
          <li role="none" className="border-t border-gray-100">
            <button 
              role="menuitem"
              onClick={() => {
                onLogoutClick?.();
                onToggle?.();
              }}
              className="w-full px-4 py-3 text-left text-red-600 hover:bg-red-50 transition flex items-center gap-3 font-medium"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}