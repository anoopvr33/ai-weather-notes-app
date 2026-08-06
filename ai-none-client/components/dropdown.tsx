"use client";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  //   DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import api from "@/services/baseUrl";
import { toast } from "react-hot-toast/headless";
import useUser from "@/services/authAPI";

export default function Header() {
  const router = useRouter();

  const { user, loading } = useUser();

  // const user={name:"Anoop",email:"sadsad",}

  const logout = async () => {
    try {
      await api.post("/auth/logout", {});
      toast.success("Logout Successful");
      router.replace("/login");
    } catch (err) {
      toast.error("Logout Failed");
      console.error(err);
    }
  };

  const getInitials = (name?: string) => {
    if (!name) return "";

    const words = name.trim().split(/\s+/);

    if (words.length === 1) {
      return words[0][0].toUpperCase();
    }

    return (words[0][0] + words[1][0]).toUpperCase();
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar className="cursor-pointer">
            <AvatarFallback>{getInitials(user?.name)}</AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuGroup>
            <div className="px-2 py-2">
              <p className="font-medium">{user?.name}</p>

              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          {/* 
          <DropdownMenuItem>Profile</DropdownMenuItem>

          <DropdownMenuItem>Settings</DropdownMenuItem> */}

          {/* <DropdownMenuSeparator /> */}

          <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
