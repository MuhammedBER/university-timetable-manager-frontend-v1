"use client";

import * as React from "react";
import { BookOpen, Home, User, Network, LandPlot } from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import logo from "@/assets/logo.png";
import logo_witout_text from "@/assets/logo-witout-text.png";

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Home",
      url: "/dashbord/",
      icon: Home,
      isActive: true,
    },
    {
      title: "Professor",
      url: "/dashbord/professors",
      icon: User,
    },
    {
      title: "Courses",
      url: "/dashbord/courses",
      icon: BookOpen,
    },
    {
      title: "Fields",
      url: "/dashbord/fields",
      icon: Network,
    },
    {
      title: "Rooms",
      url: "/dashbord/rooms",
      icon: LandPlot,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { open } = useSidebar();

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <div className="h-20 flex items-center justify-center">
          {open ? (
            <img
              src={logo}
              alt="logo"
              className="w-30"
            />
          ) : (
            <img
              src={logo_witout_text}
              alt="logo"
              className="w-10"
            />
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
