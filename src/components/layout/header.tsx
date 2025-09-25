"use client";
import { useAuth } from "@/context/auth-context";
import { Avatar, AvatarFallback } from "@radix-ui/react-avatar";
import { LogOutIcon } from "lucide-react";
import { NextPage } from "next";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const Header: NextPage = () => {
  const { user, logout } = useAuth();
  const [userName, setUserName] = useState<string>("Usuario");
  const router = useRouter();
  const handleLogout = () => {
    logout();
    router.replace("/login");
  };
  useEffect(() => {
    if (user) {
      setUserName(user.username || "Usuario");
    }
  }, [user]);
  return (
    <div className="flex w-full items-center justify-between border-b-2 border-gray-200 bg-poseidon text-white p-2">
      <div className="flex w-full items-center justify-between">
        
        <Avatar className="w-10 h-10 rounded-full bg-white text-gray-800 items-center justify-center flex">
          <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="cursor-pointer flex items-center rounded-full bg-gray-50 w-10 h-10 p-2 space-x-4">
          <LogOutIcon color="gray" onClick={handleLogout} />
        </div>
      </div>
    </div>
  );
};

export default Header;
