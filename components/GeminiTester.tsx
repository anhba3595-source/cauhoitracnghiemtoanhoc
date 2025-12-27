
import React, { useState } from 'react';
import { generateSimpleResponse } from '../services/geminiService';

export const GeminiTester: React.FC = () => {
  const [prompt, setPrompt] = useState('Hãy chào người dùng một cách chuyên nghiệp bằng tiếng Việt.');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleTest = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);
    setSuccess(false);
    try {
      const result = await generateSimpleResponse(prompt);
      setResponse(result);
      setSuccess(true);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Có lỗi xảy ra khi gọi API. Vui lòng kiểm tra lại API Key trong biến môi trường.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6 border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Kiểm tra kết nối Gemini</h2>
          <p className="text-sm text-gray-500">Xác thực API Key của bạn đã được cấu hình đúng.</p>
        </div>
        {success && (
          <div className="flex items-center text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs font-bold animate-bounce border border-green-200">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
            KẾT NỐI OK
          </div>
        )}
      </div>

      <div className="space-y-5">
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 shadow-inner">
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Thông điệp kiểm tra</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full bg-transparent text-gray-700 text-sm focus:outline-none resize-none"
            rows={2}
          />
        </div>

        <button
          onClick={handleTest}
          disabled={loading || !prompt}
          className={`w-full py-4 rounded-xl font-bold text-white transition-all shadow-lg active:scale-95 flex items-center justify-center space-x-2 ${
            loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-blue-200'
          }`}
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Đang kiểm tra...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              <span>Gửi Yêu Cầu Thử Nghiệm</span>
            </>
          )}
        </button>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start space-x-3">
            <svg className="w-5 h-5 text-red-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
            <div className="text-sm text-red-800">
              <p className="font-bold">Lỗi cấu hình!</p>
              <p className="opacity-80">{error}</p>
            </div>
          </div>
        )}

        {response && (
          <div className="mt-8 animate-fadeIn">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Kết quả từ Gemini</h3>
            <div className="p-5 bg-white border border-blue-100 rounded-2xl shadow-sm text-gray-800 text-sm leading-relaxed relative">
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V5C14.017 3.89543 14.9124 3 16.017 3H19.017C21.2261 3 23.017 4.79086 23.017 7V15C23.017 17.2091 21.2261 19 19.017 19H17.517C17.2408 19 17.017 19.2239 17.017 19.5V21H14.017ZM1 21L1 18C1 16.8954 1.89543 16 3 16H6C6.55228 16 7 15.5523 7 15V9C7 8.44772 6.55228 8 6 8H3C1.89543 8 1 7.10457 1 6V5C1 3.89543 1.89543 3 3 3H6C8.20914 3 10 4.79086 10 7V15C10 17.2091 8.20914 19 6 19H4.5C4.22386 19 4 19.2239 4 19.5V21H1ZM14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V5C14.017 3.89543 14.9124 3 16.017 3H19.017C21.2261 3 23.017 4.79086 23.017 7V15C23.017 17.2091 21.2261 19 19.017 19H17.517C17.2408 19 17.017 19.2239 17.017 19.5V21H14.017Z"></path></svg>
              </div>
              {response}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
