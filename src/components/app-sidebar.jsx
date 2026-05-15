import * as React from "react"
import {
  House,
  UserRound,
  LibraryBig,
  CalendarDays,
  MessageCircle,
  UsersRound,
  ChartLine,
  Shield,
  MessagesSquare,
} from "lucide-react"
import { NavMain } from "@/components/nav-main"
import { Sidebar, SidebarContent } from "@/components/ui/sidebar"
import { useLocation } from "react-router-dom"

export function AppSidebar({ ...props }) {
  const location = useLocation()
  const p = location.pathname

  const navItems = [
    {
      title: "Dashboard",
      url: "/admin",
      icon: House,
      isActive: p === "/admin" || p === "/admin/",
    },
    {
      title: "User Management",
      url: "/admin/user",
      icon: UserRound,
      isActive: p.startsWith("/admin/user"),
    },
    {
      title: "Resource Management",
      url: "/admin/resources",
      icon: LibraryBig,
      isActive: p.startsWith("/admin/resources"),
    },
    {
      title: "Event Management",
      url: "/admin/events",
      icon: CalendarDays,
      isActive: p.startsWith("/admin/events"),
    },
    {
      title: "Mentorship Approvals",
      url: "/admin/mentorship",
      icon: MessageCircle,
      isActive: p.startsWith("/admin/mentorship"),
    },
    {
      title: "Forum Management",
      url: "/admin/forums",
      icon: MessagesSquare,
      isActive: p.startsWith("/admin/forums"),
    },
    {
      title: "Feedback & Reports",
      url: "/admin/feedback",
      icon: UsersRound,
      isActive: p.startsWith("/admin/feedback"),
    },
    {
      title: "Platform Analytics",
      url: "/admin/analytics",
      icon: ChartLine,
      isActive: p.startsWith("/admin/analytics"),
    },
    {
      title: "Audit Logs",
      url: "/admin/audit-logs",
      icon: Shield,
      isActive: p.startsWith("/admin/audit-logs"),
    },
  ]

  return (
    <Sidebar
      className="top-(--header-height) h-[calc(100svh-var(--header-height))]!"
      {...props}
    >
      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>
    </Sidebar>
  )
}
