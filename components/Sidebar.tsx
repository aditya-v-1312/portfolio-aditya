'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (href: string) => pathname === href;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/experience', label: 'Experience' },
    { href: '/projects', label: 'Projects' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      {/* Desktop sidebar: always visible on sm and up */}
      <aside className="hidden sm:block fixed left-0 top-0 bottom-0 w-64 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-r border-gray-200 dark:border-gray-700 z-20">
        <div className="flex h-16 items-center justify-between px-4 border-b border-gray-200 dark:border-gray-700">
          <div className="text-xl font-semibold flex items-center">
            <span className="mr-2">AD</span><span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Addy</span>
          </div>
          <button onClick={toggleMenu} className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <nav className="mt-6 space-y-1 px-3 pb-4">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium
                     ${isActive(href) ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100' : 'hover:bg-gray-50 dark:hover:bg-gray-600'}`}
            >
              {/* TODO: add icons */}
              <span className="mr-3">{label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Mobile drawer: off-canvas menu */}
      <aside className="fixed inset-0 z-30 flex items-end sm:hidden">
        {/* backdrop */}
        <div className="relative w-full h-full bg-black bg-opacity-50 backdrop-blur-sm onClick={toggleMenu}" />
        {/* drawer */}
        <div className="w-64 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-l border-gray-200 dark:border-gray-700 p-4 space-y-2 transform transition-transform duration-300
             {isMenuOpen ? 'translate-x-0' : '-translate-x-full'}">
          <div className="flex justify-between items-center mb-4">
            <div className="text-xl font-semibold flex items-center">
              <span className="mr-2">AD</span><span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Addy</span>
            </div>
            <button onClick={toggleMenu} className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
          <nav className="space-y-1">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`block px-3 py-2 rounded-md text-sm font-medium
                       ${isActive(href) ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100' : 'hover:bg-gray-50 dark:hover:bg-gray-600'}`}
                onClick={toggleMenu}
              >
                <span className="mr-2">{label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}