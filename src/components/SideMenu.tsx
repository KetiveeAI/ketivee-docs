"use client";

import React, { useState } from "react";
import Link from "next/link";
import AuthStatus from "./AuthStatus";
import { ChevronDown, ChevronRight } from "lucide-react";

interface LinkItem {
  id: string;
  title: string;
  path: string;
}

interface Category {
  title: string;
  links: LinkItem[];
}

interface SideMenuProps {
  docs: LinkItem[];
}

function Branch({ title, links }: Category) {
  const [open, setOpen] = useState(true);

  return (
    <div className="mb-3">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-3 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      >
        <span>{title}</span>
        {open ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>
      {open && (
        <ul className="mt-1 ml-3 border-l border-gray-200 dark:border-gray-700 space-y-1">
          {links.map((link) => (
            <li key={link.id}>
              <Link
                href={link.path}
                className="block pl-4 pr-2 py-1.5 text-sm text-gray-600 dark:text-gray-400 rounded hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100 transition"
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function SideMenu({ docs }: SideMenuProps) {
  const categories: Category[] = [
    {
      title: "Cosmos",
      links: [{ id: "cosmos", title: "Forum", path: "/cosmos" }],
    },
    {
      title: "Documentation",
      links: [{ id: "home", title: "Home", path: "/" }, ...docs],
    },
    {
      title: "Community",
      links: [
        { id: "blog", title: "Blog", path: "/blog" },
        { id: "discord", title: "Discord", path: "/discord" },
        { id: "github", title: "GitHub", path: "https://github.com" },
      ],
    },
  ];

  return (
    <aside className="w-72 bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark flex flex-col border-r border-gray-200 dark:border-gray-800">
      <div className="flex-grow p-4 overflow-y-auto custom-scroll">
        {categories.map((cat, idx) => (
          <Branch key={idx} title={cat.title} links={cat.links} />
        ))}
      </div>
      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <AuthStatus />
      </div>
    </aside>
  );
}
