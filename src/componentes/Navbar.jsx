import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { title: 'Inicio', path: '/' },
  { title: 'Buscar', path: '/buscar' },
  // Agrega rutas para crear y editar si las implementas
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gray-800 text-white sticky top-0 z-50">
      <div className="max-w-4xl mx-auto flex items-center justify-between p-4">
        <Link to="/" className="text-xl font-bold hover:text-yellow-400 transition">
          Blog de Informática
        </Link>

        {/* Menú normal para desktop */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map(({ title, path }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                isActive ? 'text-yellow-400' : 'hover:text-yellow-300'
              }
              end
            >
              {title}
            </NavLink>
          ))}
        </div>

        {/* Menú hamburguesa para móvil */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)} aria-label="Toggle Menu">
            {open ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <motion.path
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 45 }}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <motion.path
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 0 }}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-gray-700"
          >
            {navLinks.map(({ title, path }) => (
              <NavLink
                key={path}
                to={path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  'block px-4 py-2 border-b border-gray-600 ' +
                  (isActive ? 'text-yellow-400' : 'hover:text-yellow-300')
                }
                end
              >
                {title}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
