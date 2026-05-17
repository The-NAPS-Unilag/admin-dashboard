import { SidebarIcon, LogOut } from "lucide-react"
import { SearchForm } from "@/components/search-form"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useSidebar } from "@/components/ui/sidebar"
import { useAuth } from "@/context/AuthContext"
import { useNavigate } from "react-router-dom"

export function SiteHeader() {
  const { toggleSidebar } = useSidebar()
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <header className="bg-background sticky top-0 z-50 flex w-full items-center border-b">
      <div className="flex h-(--header-height) w-full items-center gap-2 px-4">
        <div className="flex items-center gap-2">
          <img src="/NAPS_LOGO.png" alt="NAPS" className="w-6 h-6 object-contain" />
          <Button className="h-8 w-8" variant="ghost" size="icon" onClick={toggleSidebar}>
            <SidebarIcon />
          </Button>
          <Separator orientation="vertical" className="mr-2 h-4" />
        </div>
        <SearchForm className="flex-grow max-w-lg mx-auto" />
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className="ml-auto flex items-center gap-2 text-gray-600 hover:text-red-600"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Sign out</span>
        </Button>
      </div>
    </header>
  )
}
