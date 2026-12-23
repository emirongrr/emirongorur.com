"use client";

import Link from "next/link";
import { useState } from "react";
import { HiOutlineX } from "react-icons/hi";
import { RxHamburgerMenu } from "react-icons/rx";

type Props = { links: { title: string; href: string }[]; label: string };

export function MobileMenu({ links, label }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="rounded-md border border-zinc-200 bg-secondary-bg p-2 dark:border-zinc-800 dark:bg-primary-bg"
      >
        {open ? (
          <HiOutlineX className="text-xl" />
        ) : (
          <RxHamburgerMenu className="text-xl" />
        )}
      </button>
      {open ? (
        <nav className="absolute left-0 top-full h-dvh w-full bg-white dark:bg-zinc-900">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-zinc-200 p-6 text-lg font-semibold dark:border-zinc-800 dark:text-white"
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
