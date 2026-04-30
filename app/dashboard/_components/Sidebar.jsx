"use client";
import { CircleUser, FileVideo, PanelsTopLeft, ShieldPlus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export default function Sidebar() {
  const menuOption = [
    { id: 1, name: "Dashboard", path: "/dashboard", icon: PanelsTopLeft },
    {
      id: 2,
      name: "Add New",
      path: "/dashboard/add-new",
      icon: FileVideo,
    },

    {
      id: 3,
      name: "Upgrade",
      path: "/upgrade",
      icon: ShieldPlus,
    },
    { id: 4, name: "Account", path: "/account", icon: CircleUser },
  ];
  const currentPath = usePathname();
  console.log(currentPath);
  return (
    <div className="w-64 h-screen p-5 shadow-md">
      <div className="grid gap-3">
        {menuOption.map((item, index) => {
          return (
            <Link href={item.path} key={item.id}>
              <div
                className={`flex items-center gap-3 p-5 hover:bg-primary hover:text-white rounded-md cursor-pointer ${currentPath === item.path ? "bg-primary text-white" : ""} `}
              >
                <item.icon />
                <h1>{item.name}</h1>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
