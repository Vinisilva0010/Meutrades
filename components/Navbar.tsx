import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const NavItem: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => {
  const activeStyle = {
    color: '#00FFFF',
    textShadow: '0 0 5px #00FFFF, 0 0 8px #00FFFF',
  };

  return (
    <NavLink to={to} style={({ isActive }) => (isActive ? activeStyle : {})}>
      {({ isActive }) => (
        <motion.div
          className="px-4 py-2 text-sm md:text-base font-bold tracking-wider transition-colors duration-300 hover:text-[#00FFFF] relative"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {children}
          {isActive && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#00FFFF] to-transparent"
              layoutId="underline"
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            />
          )}
        </motion.div>
      )}
    </NavLink>
  );
};

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/60 backdrop-blur-md border-b border-b-[#00FFFF]/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-bold neon-text-blue"
          >
            CTJ Pro
          </motion.div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <NavItem to="/">Painel</NavItem>
            <NavItem to="/trades">Negociações</NavItem>
            <NavItem to="/notes">Anotações</NavItem>
          </div>
        </div>
      </div>
    </nav>
  );
};