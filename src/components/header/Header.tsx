import DesktopNav from "./desktopNav"
import MobileNav from "./mobileNav"

export default function AppNav() {
  return (
    <>
      <header className="hidden md:block">
        <DesktopNav />
      </header>

      <footer className="md:hidden">
        <MobileNav />
      </footer>
    </>
  )
}




