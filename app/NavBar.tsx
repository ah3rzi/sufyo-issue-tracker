import Link from "next/link";
import React from "react";
import { BsBugFill } from "react-icons/bs";

const NavBar = () => {
  const links = [
    { href: "/", label: "Dashboard" },
    { href: "/issue", label: "Issue" },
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
            className="text-slate-500 hover:text-slate-800"
          >
            {link.label}
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default NavBar;
