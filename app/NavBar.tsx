"use client";
import { Box } from "@radix-ui/themes";
import classNames from "classnames";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BsBugFill } from "react-icons/bs";
import { AiFillBug } from "react-icons/ai";

const NavBar = () => {
  const currentPath = usePathname();
  const links = [
    { href: "/", label: "Dashboard" },
    { href: "/issues/list", label: "Issues" },
  ];
  const { status, data: session } = useSession();

  return (
    <div className="flex space-x-6 border-b h-14 px-5 mb-5 items-center">
      <Link href="/">
        <BsBugFill size="25px" />
        {/* <AiFillBug size="25px" /> */}
      </Link>
      <ul className="flex space-x-6">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={classNames({
                "text-slate-800": link.href === currentPath,
                "text-slate-500": link.href !== currentPath,
                "hover:text-slate-800 transition-colors": true,
              })}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <Box>
        {status === "unauthenticated" && (
          <Link href={"/api/auth/signin"}>Login</Link>
        )}
        {status === "authenticated" && (
          <Link href={"/api/auth/signout"}>Logout</Link>
        )}
      </Box>
    </div>
  );
};

export default NavBar;
