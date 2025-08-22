"use client"
import Logo from "./logo";
import { Button } from "../ui/button";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";

const navMenus = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Docs",
    path: "/docs",
  },
  {
    name: "Connect",
    path: "/connect",
  },
  {
    name: "Pricing",
    path: "/pricing",
  },
  {
    name: "Changelogs",
    path: "/changelogs",
  },
  {
    name: "Community",
    path: "/community",
  },
];

const Navbar = () => {
  const pathname = usePathname();
  return (
    <div className="w-full max-w-screen-2xl px-5 md:px-14 mx-auto fixed top-0 left-0 right-0 py-4 z-50">
      <div className="w-full p-3 rounded-xl flex justify-between items-center bg-[#111214] border-[1px] backdrop-blur-md border-neutral-800">
        <Logo />
        <div className="flex items-center gap-2">
          {navMenus.map((item) => (
            <Link
              key={item.name}
              href={item.path}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium",
                pathname === item.path
                  ? "bg-neutral-800 text-white"
                  : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>
        <div className="flex items-center space-x-4 text-white">
          <Button className="bg-secondary text-white hover:bg-secondary/80">
            Become an Organizer
          </Button>
          <Button>Login</Button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
