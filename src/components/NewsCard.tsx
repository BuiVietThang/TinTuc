/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Clock, MessageSquare, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { NewsArticle } from '../types';

interface NewsCardProps {
  article: NewsArticle;
  key?: string | number;
}

export default function NewsCard({ article }: NewsCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl overflow-hidden group cursor-pointer border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300"
    >
      <div className="relative aspect-video overflow-hidden bg-gray-100">
        <img 
          src={article.imageUrl} 
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 font-sans text-xs text-gray-400 flex items-center justify-center italic"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1585829365234-78d951461142?auto=format&fit=crop&q=80&w=800';
          }}
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-black px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
            {article.category}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-2 text-gray-400 text-xs mb-3 font-medium uppercase tracking-wide">
          <span>{article.author}</span>
          <span>•</span>
          <span className="flex items-center gap-1 font-mono">
            <Clock size={12} /> {article.readTime}
          </span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 leading-snug group-hover:text-blue-600 transition-colors mb-2">
          {article.title}
        </h3>
        
        <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed mb-4">
          {article.excerpt}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-50 uppercase font-bold text-[10px] tracking-widest text-gray-400">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 hover:text-black transition-colors">
              <MessageSquare size={14} /> 12
            </button>
            <button className="flex items-center gap-1 hover:text-black transition-colors">
              <Share2 size={14} /> CHIA SẺ
            </button>
          </div>
          <span>{article.publishedAt}</span>
        </div>
      </div>
    </motion.div>
  );
}
