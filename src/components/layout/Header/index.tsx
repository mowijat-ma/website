// import { Navbar1 } from "@/components/navbar"
import { NAVIGATION_LINKS } from "@/data/navigation"
import DesktopNavbar  from "./DesktopNavbar"
// import MobileNavbar from "./MobileNavbar"
import MobileNavigation from "./MobileNavbar"
import MobileHeader from "./MobileHeader"

const Header = () => {

  return <header className="lg:max-w-6xl w-full mx-auto bg-background px-4 border-mesure print:hidden">
  {/* <Navbar1 menu={links} /> */}
  {/* <LogoBar /> */}
    {/* <Separator className="my-2" /> */}
    <DesktopNavbar links={NAVIGATION_LINKS || []} />
    <MobileHeader />
    <MobileNavigation />
  </header>
}

export default Header
