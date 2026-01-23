'use client';

import { usePathname } from 'next/navigation';
import React from 'react';

interface LinkData {
  id: string;
  title: string;
  path: string;
}

interface NavLinksProps {
  links: LinkData[];
}

const NavLinks: React.FC<NavLinksProps> = ({ links }) => {
  const pathname = usePathname();

  return (
    <nav>
      <ul>
        {links.map(({ id, title, path }) => {
          const isActive = pathname === path || (path !== '/' && pathname.startsWith(path));
          return (
            <li key={id}>
              <a
                href={path}
                className={`block px-4 py-2 text-sm rounded-md transition-all duration-200 ease-in-out ${
                  isActive
                    ? 'bg-gray-200 dark:bg-gray-700 font-semibold text-gray-900 dark:text-white shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/60 hover:shadow-lg'
                }`}
                style={{ fontSize: '12px' }}
              >
                {title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default NavLinks;
