// GEN-Z STREETWEAR HEADER – BLACK / WHITE / NEON ACCENT
// LOGIC UNCHANGED — DESIGN + BRAND ONLY

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  User,
  Menu,
  Search,
  LogOut,
  X,
  Home,
  Package,
  Info,
  Phone,
} from 'lucide-react';

import logoImage from '../assets/logo2.png';

import { useStore } from '../store/useStore';
import { useAuth } from '@/contexts/AuthContext';
import { useSettings } from '@/hooks/useSettings';

import { motion, AnimatePresence } from 'framer-motion';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import SearchSidebar from './SearchSidebar';

interface HeaderProps {
  isAdminRoute?: boolean;
}

const Header: React.FC<HeaderProps> = ({ isAdminRoute = false }) => {
  if (isAdminRoute) return null;

  const { settings } = useSettings();
  const { cartItems, toggleCart } = useStore();
  const { user, isAdmin, signOut, profile } = useAuth();
  const navigate = useNavigate();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const cartItemsCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleNavigation = (path: string) => {
    navigate(path);
    closeMobileMenu();
  };

  return (
    <motion.header
      className="sticky top-0 z-50 bg-white border-b border-black/10"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* TOP STRIP */}
      {settings?.store_phone && (
        <div className="bg-black text-white py-1 text-xs tracking-widest uppercase overflow-hidden">
          <div className="animate-marquee whitespace-nowrap">
            {Array(6).fill(null).map((_, i) => (
              <span key={i} className="mx-6 opacity-90">
                Free Shipping on Orders Above ₹999 • New Drops Every Week • Support: {settings.store_phone}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* DESKTOP HEADER */}
      <div className="hidden md:flex items-center justify-between h-20 px-8 max-w-[1400px] mx-auto">
        {/* LOGO */}
        <Link to="/" className="flex items-center space-x-3">
          <img
            src={logoImage}
            alt="TDA Collections"
            className="h-12 w-auto object-contain"
          />
          <span className="brand-font text-2xl tracking-wide uppercase">
            TDA Collections
          </span>
        </Link>

        {/* NAV */}
        <nav className="flex items-center space-x-10 text-sm font-medium uppercase tracking-widest">
          {[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/products' },
            { label: 'About', to: '/about' },
            { label: 'Contact', to: '/contact' },
          ].map((item, i) => (
            <Link
              key={i}
              to={item.to}
              className="hover:text-accent transition"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-2 hover:bg-black/5 rounded-full transition"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={toggleCart}
            className="relative p-2 hover:bg-black/5 rounded-full transition"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center">
                {cartItemsCount > 99 ? '99+' : cartItemsCount}
              </span>
            )}
          </button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger>
                <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center text-sm font-semibold">
                  {user.email?.charAt(0).toUpperCase()}
                </div>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="w-48">
                <DropdownMenuItem onClick={() => navigate('/profile')}>
                  <User className="mr-2 h-4 w-4" /> Profile
                </DropdownMenuItem>

                {isAdmin && (
                  <DropdownMenuItem onClick={() => navigate('/admin')}>
                    <User className="mr-2 h-4 w-4" /> Admin
                  </DropdownMenuItem>
                )}

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={signOut}>
                  <LogOut className="mr-2 h-4 w-4" /> Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <button
              onClick={() => navigate('/auth')}
              className="p-2 hover:bg-black/5 rounded-full"
            >
              <User className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* MOBILE HEADER */}
      <div className="md:hidden flex items-center justify-between h-14 px-4 bg-white border-b border-black/10">
        <button onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>

        <img
          src={logoImage}
          alt="TDA Collections"
          className="h-9"
        />

        <div className="flex items-center space-x-2">
          <button onClick={() => setIsSearchOpen(true)}>
            <Search className="w-5 h-5" />
          </button>
          <button onClick={toggleCart} className="relative">
            <ShoppingCart className="w-5 h-5" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/40 z-40"
              onClick={closeMobileMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl z-50 p-6"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
            >
              <nav className="space-y-4">
                {[
                  { to: '/', label: 'Home', icon: Home },
                  { to: '/products', label: 'Shop', icon: Package },
                  { to: '/about', label: 'About', icon: Info },
                  { to: '/contact', label: 'Contact', icon: Phone },
                ].map((item, i) => (
                  <button
                    key={i}
                    onClick={() => handleNavigation(item.to)}
                    className="flex items-center space-x-3 w-full p-3 rounded-xl bg-black/5"
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="uppercase tracking-widest text-sm font-medium">
                      {item.label}
                    </span>
                  </button>
                ))}
              </nav>

              <div className="mt-6">
                {user ? (
                  <button
                    onClick={signOut}
                    className="w-full p-3 bg-black text-white rounded-xl uppercase tracking-widest text-sm"
                  >
                    Sign Out
                  </button>
                ) : (
                  <button
                    onClick={() => handleNavigation('/auth')}
                    className="w-full p-3 bg-black text-white rounded-xl uppercase tracking-widest text-sm"
                  >
                    Sign In / Register
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* SEARCH */}
      <SearchSidebar
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </motion.header>
  );
};

export default Header;
