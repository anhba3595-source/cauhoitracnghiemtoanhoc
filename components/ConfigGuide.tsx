
import React from 'react';

export const ConfigGuide: React.FC = () => {
  return (
    <div className="p-8 space-y-12">
      <section>
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Kiểm tra File Cấu Hình</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
            <h3 className="font-bold text-gray-800 mb-2">vercel.json</h3>
            <p className="text-sm text-gray-500 mb-4">Đảm bảo định tuyến hoạt động mượt mà, không lỗi 404 khi tải lại trang.</p>
            <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto">
              <code className="text-xs text-green-400">"source": "/(.*)"</code><br/>
              <code className="text-xs text-green-400">"destination": "/index.html"</code>
            </div>
            <p className="mt-3 text-xs text-green-600 flex items-center">
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path></svg>
              Trạng thái: Đã tối ưu
            </p>
          </div>

          <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
            <h3 className="font-bold text-gray-800 mb-2">index.html</h3>
            <p className="text-sm text-gray-500 mb-4">Tham chiếu entry point cho React thông qua ES Modules.</p>
            <div className="bg-gray-900 rounded-lg p-3">
              <code className="text-xs text-blue-300">&lt;script type="module" src="index.tsx"&gt;</code>
            </div>
            <p className="mt-3 text-xs text-green-600 flex items-center">
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path></svg>
              Trạng thái: Đã cập nhật
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-purple-600 p-2 rounded-lg text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Hướng dẫn Setup Biến Môi Trường</h2>
        </div>

        <div className="bg-indigo-900 rounded-2xl p-8 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-indigo-700 h-8 w-8 rounded-full flex items-center justify-center font-bold mr-4 shrink-0">1</div>
                <div>
                  <h4 className="font-bold text-lg">Truy cập Vercel Settings</h4>
                  <p className="text-indigo-200 text-sm">Vào Project Dashboard của bạn trên Vercel, chọn tab <strong>Settings</strong> ở thanh điều hướng phía trên.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-indigo-700 h-8 w-8 rounded-full flex items-center justify-center font-bold mr-4 shrink-0">2</div>
                <div>
                  <h4 className="font-bold text-lg">Mở Environment Variables</h4>
                  <p className="text-indigo-200 text-sm">Chọn menu <strong>Environment Variables</strong> bên tay trái.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-indigo-700 h-8 w-8 rounded-full flex items-center justify-center font-bold mr-4 shrink-0">3</div>
                <div>
                  <h4 className="font-bold text-lg">Thêm Cặp Key/Value</h4>
                  <div className="mt-3 grid grid-cols-2 gap-4">
                    <div className="bg-indigo-800/50 p-3 rounded-lg border border-indigo-500/30">
                      <span className="text-xs uppercase text-indigo-300 block mb-1">Key</span>
                      <code className="text-yellow-400 font-bold">API_KEY</code>
                    </div>
                    <div className="bg-indigo-800/50 p-3 rounded-lg border border-indigo-500/30">
                      <span className="text-xs uppercase text-indigo-300 block mb-1">Value</span>
                      <code className="text-pink-400 font-bold italic">Lấy từ AI Studio</code>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-indigo-700 h-8 w-8 rounded-full flex items-center justify-center font-bold mr-4 shrink-0">4</div>
                <div>
                  <h4 className="font-bold text-lg">Redeploy (Quan trọng)</h4>
                  <p className="text-indigo-200 text-sm">Sau khi lưu, biến môi trường chỉ có hiệu lực ở lần build tiếp theo. Bạn hãy vào tab <strong>Deployments</strong> -> Chọn bản build mới nhất -> Nhấn <strong>Redeploy</strong>.</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative background element */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
        </div>
      </section>
    </div>
  );
};
