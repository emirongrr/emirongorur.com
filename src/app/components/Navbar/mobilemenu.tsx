"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import {
  HiBeaker,
  HiBookmarkAlt,
  HiHome,
  HiOutlineX,
  HiUser,
} from "react-icons/hi";
import { getNavigationItems } from "../../config/navigation";

const iconByKey = {
  home: HiHome,
  about: HiUser,
  projects: HiBeaker,
  blog: HiBookmarkAlt,
};

export default function MobileMenu({ lng }: { lng: string }) {
  const [navShow, setNavShow] = useState(false);
  const isTurkish = lng === "tr";
  const data = getNavigationItems(lng).map((item) => ({
    ...item,
    icon: iconByKey[item.key],
  }));

  const onToggleNav = () => setNavShow((status) => !status);

  useEffect(() => {
    if (!navShow) return;

    // The menu is hidden on wide screens, so it must not keep the scroll lock.
    const wide = window.matchMedia("(min-width: 768px)");
    const close = () => setNavShow(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.body.style.overflow = "hidden";
    wide.addEventListener("change", close);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      wide.removeEventListener("change", close);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [navShow]);

  return (
    <>
      <button
        aria-label={isTurkish ? "Menüyü aç veya kapat" : "Toggle menu"}
        aria-expanded={navShow}
        onClick={onToggleNav}
        className="md:hidden dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 rounded-md p-2"
      >
        <RxHamburgerMenu className="text-xl" />
      </button>
      <div
        // Off screen but still in the page: keep it out of the tab order.
        inert={!navShow}
        className={`md:hidden fixed left-0 top-0 z-10 h-full w-full transform duration-[600ms] ease-[cubic-bezier(0.7,0,0,1)] dark:bg-zinc-900 bg-white ${
          navShow ? "translate-x-0 rounded-none" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mt-6 px-8">
          <span />

          <button
            aria-label={isTurkish ? "Menüyü aç veya kapat" : "Toggle menu"}
            onClick={onToggleNav}
            className={`md:hidden dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 rounded-full p-2 duration-500 ${
              !navShow ? "-rotate-[360deg]" : ""
            }`}
          >
            <HiOutlineX className="text-xl" />
          </button>
        </div>
        <nav className="mt-6" aria-label={isTurkish ? "Mobil menü" : "Mobile navigation"}>
          <ul className="flex flex-col">
            {data.map((link, id) => (
              <li key={id}>
                <Link
                    key={link.title}
                    href={link.href}
                    className="flex items-center gap-x-2 font-semibold text-lg text-zinc-800 dark:text-white p-6 group"
                    onClick={onToggleNav}
                  >
                    <link.icon
                      className="text-zinc-500 group-hover:dark:text-white group-hover:text-zinc-800 duration-300"
                      aria-hidden="true"
                    />
                    {link.title}
                  </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
