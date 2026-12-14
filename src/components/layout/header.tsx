"use client";
import { useAuth } from "@/context/auth-context";
import { Avatar, AvatarFallback } from "@radix-ui/react-avatar";
import { NextPage } from "next";
import { useEffect, useState } from "react";
import { SidebarInset, SidebarTrigger, useSidebar } from "../ui/sidebar";
import { Separator } from "../ui/separator";
import { Rate } from "./rate";
import Loading from "../ui/Loading";

const Header: NextPage = () => {
  const { isMobile } = useSidebar();

  const { user } = useAuth();
  const [userName, setUserName] = useState<string>("Usuario");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (user) {
      setUserName(user.username);
    }
  }, [user]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <nav className="sticky top-0 z-50 w-full border-b shadow-sm">
      <div
        className={`flex items-center bg-poseidon justify-between p-3 w-full text-neutral-700 dark:text-white transition-all duration-300 ${
          isScrolled
            ? "shadow-sm bg-white/80 backdrop-blur-md dark:bg-neutral-950/80"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center space-x-2 justify-between">
          {isMobile ? (
            <>
              {" "}
              <SidebarTrigger className="-ml-1 text-white" />{" "}
            </>
          ) : (
            ""
          )}
        </div>
        <div>
          <Rate/>
        </div>
        <Avatar className="w-10 h-10 rounded-full bg-white text-gray-800 items-center justify-center flex">
          <AvatarFallback>{userName?.charAt(0) || 'U'}</AvatarFallback>
        </Avatar>
      </div>
    </nav>
  );
};

export default Header;
