import * as React from "react"
import {
  House,
  UserRound,
  LibraryBig,
  CalendarX,
  MessageCircleX,
  UsersRound,
  ChartLine
} from "lucide-react"
import { NavMain } from "@/components/nav-main"
import {
  Sidebar,
  SidebarContent,
} from "@/components/ui/sidebar"
import { useLocation } from "react-router-dom"

export function AppSidebar({
  ...props
}) {
  const location = useLocation();
  const currentPath = location.pathname;

  const navItems = [
    {
      title: "Dashboard",
      url: "/admin",
      icon: House,
      // Active if exactly at /admin or if it's just the base route
      isActive: currentPath === "/admin" || currentPath === "/admin/",
    },
    {
      title: "User Management",
      url: "/admin/user",
      icon: UserRound,
      isActive: currentPath.includes("/admin/user"),
    },
    {
      title: "Resource Management",
      url: "/admin/resources",
      icon: LibraryBig,
      isActive: currentPath.includes("/admin/resources"),
    },
    {
      title: "Event Management",
      url: "#",
      icon: CalendarX,
      isActive: currentPath.includes("/admin/events"),
    },
    {
      title: "Mentorship Approvals",
      url: "/admin/mentorship",
      icon: MessageCircleX,
      isActive: currentPath.includes("/admin/mentorship"),
    },
    {
      title: "Feedback & Report",
      url: "#",
      icon: UsersRound,
      isActive: currentPath.includes("/admin/feedback"),
    },
    {
      title: "Platform Analytics",
      url: "#",
      icon: ChartLine,
      isActive: currentPath.includes("/admin/analytics"),
    },
  ];

  return (
    <Sidebar
      className="top-(--header-height) h-[calc(100svh-var(--header-height))]!"
      {...props}>
      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>
    </Sidebar>
  );
}