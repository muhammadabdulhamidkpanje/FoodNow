import { Link } from "@tanstack/react-router"

function NavLink({ to, active, children }: any) {
  return (
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      className={
        active
          ? "font-medium text-red-600 border-b border-red-400"
          : "text-gray-600 hover:text-red-400"
      }
    >
      {children}
    </Link>
  )
}
export default NavLink