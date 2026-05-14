/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { NewsArticle } from '../types';

interface HeroSectionProps {
  article: NewsArticle;
}

export default function HeroSection({ article }: HeroSectionProps) {
  return (
    <section className="px-6 py-8">
      <div className="relative h-[600px] rounded-3xl overflow-hidden group cursor-pointer lg:grid lg:grid-cols-2 bg-black">
        <div className="absolute inset-0 lg:relative lg:block h-full overflow-hidden bg-gray-900">
          <img 
            src={article.imageUrl} 
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] opacity-60 lg:opacity-100"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent lg:hidden"></div>
        </div>

        <div className="absolute inset-0 lg:relative flex flex-col justify-end lg:justify-center p-8 lg:p-16 text-white bg-black/40 lg:bg-black">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="inline-block bg-white text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              TIN NỔI BẬT • {article.category}
            </span>
            
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] mb-6 tracking-tight">
              {article.title}
            </h1>
            
            <p className="text-lg lg:text-xl text-gray-300 mb-8 max-w-xl font-light leading-relaxed">
              {article.excerpt}
            </p>
            
            <div className="flex flex-wrap items-center gap-6 mb-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center font-bold">
                  {article.author[0]}
                </div>
                <div>
                  <div className="text-sm font-bold">{article.author}</div>
                  <div className="text-xs text-gray-400 font-mono flex items-center gap-1">
                    <Clock size={12} /> {article.readTime} đọc
                  </div>
                </div>
              </div>
              <div className="text-xs text-gray-400 font-mono uppercase tracking-widest pb-1 border-b border-gray-800">
                {article.publishedAt}
              </div>
            </div>
            
            <motion.button 
              whileHover={{ x: 10 }}
              className="flex items-center gap-2 group/btn text-lg font-bold"
            >
              Xem chi tiết 
              <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center group-hover/btn:bg-blue-600 group-hover/btn:text-white transition-colors">
                <ArrowRight size={20} />
              </div>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
