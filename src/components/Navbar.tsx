/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, Bell, User, Menu } from 'lucide-react';
import { motion } from 'motion/react';
import { View } from '../types';

interface NavbarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export default function Navbar({ currentView, onViewChange }: NavbarProps) {
  const navItems: { label: string; value: View }[] = [
    { label: 'Trang chủ', value: 'home' },
    { label: 'Xu hướng', value: 'trending' },
    { label: 'Video', value: 'video' },
    { label: 'Podcast', value: 'podcast' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors lg:hidden">
          <Menu size={24} />
        </button>
        <span 
          className="text-2xl font-bold tracking-tighter text-black flex items-center gap-1 cursor-pointer"
          onClick={() => onViewChange('home')}
        >
          <span className="bg-black text-white px-2 py-0.5 rounded">V</span> 
          <span>NEWS</span>
        </span>
      </div>

      <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-600">
        {navItems.map((item) => (
          <button
            key={item.value}
            onClick={() => onViewChange(item.value)}
            className={`transition-colors relative py-1 ${
              currentView === item.value ? 'text-black' : 'hover:text-black'
            }`}
          >
            {item.label}
            {currentView === item.value && (
              <motion.div 
                layoutId="activeNav"
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-black"
              />
            )}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Search size={20} className="text-gray-600" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-sm font-medium ml-2"
        >
          <User size={18} />
          <span className="hidden sm:inline">Đăng nhập</span>
        </motion.button>
      </div>
    </nav>
  );
}
