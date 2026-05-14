/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Mic, TrendingUp, ChevronRight } from 'lucide-react';
import Navbar from './components/Navbar';
import CategoryBar from './components/CategoryBar';
import NewsCard from './components/NewsCard';
import HeroSection from './components/HeroSection';
import Footer from './components/Footer';
import { mockNews } from './data/mockNews';
import { mockVideos, mockPodcasts } from './data/mockMultimedia';
import { Category, View } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [activeCategory, setActiveCategory] = useState<Category>('Tất cả');
  const categories: Category[] = ['Tất cả', 'Thời sự', 'Công nghệ', 'Kinh doanh', 'Giải trí', 'Thể thao'];

  const filteredNews = currentView === 'trending'
    ? mockNews.filter(article => article.trending)
    : (activeCategory === 'Tất cả' 
        ? mockNews 
        : mockNews.filter(article => article.category === activeCategory));

  const featuredArticle = mockNews[0];

  const handleViewChange = (view: View) => {
    setCurrentView(view);
    setActiveCategory('Tất cả'); // Reset category when changing view
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
      case 'trending':
        return (
          <>
            {activeCategory === 'Tất cả' && currentView === 'home' && (
              <HeroSection article={featuredArticle} />
            )}

            <div className="px-6 py-12">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <h2 className="text-3xl font-bold tracking-tight">
                    {currentView === 'trending' ? 'Đang thịnh hành' : (activeCategory === 'Tất cả' ? 'Tin mới nhất' : activeCategory)}
                  </h2>
                  {currentView === 'trending' && <TrendingUp className="text-red-500" size={28} />}
                </div>
                <div className="flex items-center gap-2 text-sm font-bold text-gray-400 font-mono">
                  <span className="w-8 h-0.5 bg-gray-200"></span>
                  {filteredNews.length} BÀI VIẾT
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredNews.map((article) => (
                    <NewsCard key={article.id} article={article} />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </>
        );

      case 'video':
        return (
          <div className="px-6 py-12">
            <h2 className="text-4xl font-bold mb-12 flex items-center gap-4">
              <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center">
                <Play fill="currentColor" size={24} />
              </div>
              Thư viện Video
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {mockVideos.map((video) => (
                <motion.div 
                  key={video.id}
                  whileHover={{ y: -5 }}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-video rounded-3xl overflow-hidden mb-4">
                    <img src={video.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-300">
                        <Play fill="white" className="text-white ml-1" size={32} />
                      </div>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-black/80 px-2 py-1 rounded text-white text-xs font-mono">
                      {video.duration}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">{video.title}</h3>
                  <div className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                    <span>{video.views} lượt xem</span>
                    <span>•</span>
                    <span>{video.publishedAt}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'podcast':
        return (
          <div className="px-6 py-12">
             <h2 className="text-4xl font-bold mb-12 flex items-center gap-4">
              <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center">
                <Mic size={24} />
              </div>
              V-NEWS Podcast
            </h2>
            <div className="space-y-6">
              {mockPodcasts.map((podcast) => (
                <motion.div 
                  key={podcast.id}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-6 p-6 bg-gray-50 rounded-3xl cursor-pointer group hover:bg-black hover:text-white transition-all duration-300"
                >
                  <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                    <img src={podcast.thumbnail} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 group-hover:text-gray-500">
                      <span>{podcast.publishedAt}</span>
                      <span>•</span>
                      <span>{podcast.duration}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-1">{podcast.title}</h3>
                    <p className="text-gray-500 group-hover:text-gray-400">Host: {podcast.host}</p>
                  </div>
                  <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-white group-hover:text-black group-hover:border-white transition-all">
                    <Play fill="currentColor" size={20} className="ml-1" />
                  </button>
                </motion.div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <button className="px-8 py-3 border-2 border-black rounded-full font-bold hover:bg-black hover:text-white transition-all flex items-center gap-2 mx-auto">
                Xem tất cả podcast <ChevronRight size={20} />
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-black selection:text-white">
      <Navbar currentView={currentView} onViewChange={handleViewChange} />
      
      {(currentView === 'home' || currentView === 'trending') && (
        <CategoryBar 
          categories={categories} 
          activeCategory={activeCategory} 
          onCategoryChange={(cat) => setActiveCategory(cat)} 
        />
      )}

      <main className="max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
        
        {currentView === 'home' && (
          <section className="px-6 py-20 bg-black text-white rounded-[3rem] mx-6 mb-20">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tighter italic">Nâng tầm trải nghiệm đọc tin với V-NEWS Premium.</h2>
              <p className="text-gray-400 mb-10 text-lg">Truy cập không giới hạn, không quảng cáo và nội dung độc quyền từ các chuyên gia hàng đầu.</p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors"
              >
                Tham gia ngay
              </motion.button>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

