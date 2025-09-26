"use client";
import { useAuth } from "@/context/auth-context";
import { Avatar, AvatarFallback } from "@radix-ui/react-avatar";
import { NextPage } from "next";
import { useEffect, useState } from "react";
import { SidebarTrigger } from "../ui/sidebar";

const Header: NextPage = () => {
  const { user } = useAuth();
  const [userName, setUserName] = useState<string>("Usuario");
 
  useEffect(() => {
    if (user) {
      setUserName(user.username || "Usuario");
    }
  }, [user]);
  return (
    <div className="flex w-full items-center justify-between border-b-2 border-gray-200 bg-poseidon text-white p-2">
      <div className="flex w-full items-center justify-between">
        <SidebarTrigger />
        <Avatar className="w-10 h-10 rounded-full bg-white text-gray-800 items-center justify-center flex">
          <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
};

export default Header;
