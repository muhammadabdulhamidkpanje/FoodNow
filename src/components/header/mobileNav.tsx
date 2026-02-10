import { Link, useRouterState } from "@tanstack/react-router"
import { Home, Package, ShoppingCart, User } from "lucide-react"

import SearchInput from "../search/search"

import CartCountBadge from "./cartcount"


function MobileNav() {
  const { location } = useRouterState()

  const tabs = [
    { to: "/restaurants", label: "Browse", icon: Home },
    { to: "/orders", label: "Orders", icon: Package },
    { to: "/checkout", label: "Cart", icon: ShoppingCart },
    { to: "/profile", label: "Profile", icon: User },
  ]

  return (
    <>
      {/* Top Search Bar */}
      <div className="fixed top-0 left-0 right-0 bg-white border-b z-50 px-4 py-3 shadow-sm">
        <div className="flex items-center gap-3">
          <Link to="/" className="font-bold text-red-600 text-md shrink-0">
            FoodNow
          </Link>
          <div className="flex-1">
            <SearchInput />
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t z-50">
        <ul className="grid grid-cols-4 h-16">
          {tabs.map(({ to, label, icon: Icon }) => {
            const active = location.pathname.startsWith(to)

            return (
              <li key={to}>
                <Link
                  to={to}
                  aria-current={active ? "page" : undefined}
                  className={
                    "flex flex-col items-center justify-center text-xs relative h-full " +
                    (active ? "text-red-600 font-semibold" : "text-gray-500")
                  }
                >
                  <Icon className="w-5 h-5 mb-1" />
                  {label === "Cart" && <CartCountBadge small />}
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}

export default MobileNav