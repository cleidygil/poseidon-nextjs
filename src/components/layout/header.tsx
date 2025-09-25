"use client";
import { useAuth } from "@/context/auth-context";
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
    <header className="flex w-full items-center justify-between border-b-2 border-gray-200 bg-poseidon text-white p-2">
      <nav className="flex w-full items-center justify-between">
        <div className="flex items-center rounded-full bg-gray-800 w-10 h-10 p-2 space-x-4">
          <span>{userName }</span>
        </div>
        <div className="flex items-center rounded-full bg-gray-800 w-10 h-10 p-2 space-x-4">
          <span onClick={handleLogout}>Salir</span>
        </div>
      </nav>
    </header>
  );
};

export default Header;
