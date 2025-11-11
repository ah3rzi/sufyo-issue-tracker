"use client";
import Link from "next/link";
import React from "react";
import { BsBugFill } from "react-icons/bs";
import { usePathname } from "next/navigation";
import classNames from "classnames";

const NavBar = () => {
  const currentPath = usePathname();
  const links = [
    { href: "/", label: "Dashboard" },
    { href: "/issues", label: "Issue" },
  ];

  return (
    <div className="flex space-x-6 border-b h-14 px-5 mb-5 items-center">
      <Link href="/">
        <BsBugFill />
      </Link>
      <ul className="flex space-x-6">
        {links.map((link) => (
          <Link
            href={link.href}
            key={link.href}
            className={classNames({
              "text-slate-800 font-semibold": link.href === currentPath,
              "text-slate-500": link.href !== currentPath,
              "hover:text-slate-800 transition-colors": true,
            })}
          >
            {link.label}
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default NavBar;
