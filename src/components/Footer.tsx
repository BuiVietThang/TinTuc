/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Facebook, Twitter, Instagram, Youtube, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-200 mt-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <span className="text-2xl font-bold tracking-tighter text-black flex items-center gap-1 mb-6">
            <span className="bg-black text-white px-2 py-0.5 rounded">V</span> 
            <span>NEWS</span>
          </span>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            Nguồn tin tin cậy về công nghệ, kinh doanh và xã hội. Cập nhật những chuyển động mới nhất của thế giới mỗi ngày.
          </p>
          <div className="flex items-center gap-4 text-gray-400">
            <Facebook size={20} className="hover:text-black cursor-pointer transition-colors" />
            <Twitter size={20} className="hover:text-black cursor-pointer transition-colors" />
            <Instagram size={20} className="hover:text-black cursor-pointer transition-colors" />
            <Youtube size={20} className="hover:text-black cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Chủ đề</h4>
          <ul className="space-y-4 text-sm text-gray-600 font-medium">
            <li className="hover:text-black cursor-pointer transition-colors">Thời sự</li>
            <li className="hover:text-black cursor-pointer transition-colors">Công nghệ</li>
            <li className="hover:text-black cursor-pointer transition-colors">Kinh doanh</li>
            <li className="hover:text-black cursor-pointer transition-colors">Thể thao</li>
            <li className="hover:text-black cursor-pointer transition-colors">Giải trí</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Thông tin</h4>
          <ul className="space-y-4 text-sm text-gray-600 font-medium">
            <li className="hover:text-black cursor-pointer transition-colors">Về chúng tôi</li>
            <li className="hover:text-black cursor-pointer transition-colors">Liên hệ</li>
            <li className="hover:text-black cursor-pointer transition-colors">Tuyển dụng</li>
            <li className="hover:text-black cursor-pointer transition-colors">Chính sách bảo mật</li>
            <li className="hover:text-black cursor-pointer transition-colors">Điều khoản sử dụng</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Bản tin</h4>
          <p className="text-gray-500 text-sm mb-4">Đăng ký để nhận những tin tức quan trọng nhất vào hộp thư của bạn.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email của bạn" 
              className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-black transition-colors"
            />
            <button className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-800 transition-colors">
              Gửi
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-400 uppercase tracking-widest">
        <div>© 2024 V-NEWS MEDIA GROUP. ALL RIGHTS RESERVED.</div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><Globe size={12} /> VIETNAM (VN)</span>
          <span>COOKIES SETTINGS</span>
        </div>
      </div>
    </footer>
  );
}
