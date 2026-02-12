import React from 'react';
import { Link } from 'react-router-dom';
import { User, Calendar, Clock, MapPin, CheckCircle, Info, ArrowRight, Users, Mic2 } from 'lucide-react';

const NewBooking: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8">
      {/* Breadcrumb & Header */}
      <div className="mb-6">
        <nav className="flex text-sm text-slate-500 mb-2">
          <Link to="/" className="hover:text-primary transition-colors">首頁</Link>
          <span className="mx-2">/</span>
          <span className="hover:text-primary transition-colors cursor-pointer">預約</span>
          <span className="mx-2">/</span>
          <span className="text-slate-800 font-medium">新增預約</span>
        </nav>
        <h2 className="text-2xl font-bold text-slate-900">建立新預約</h2>
      </div>

      <form className="grid grid-cols-1 lg:grid-cols-3 gap-6" onSubmit={(e) => e.preventDefault()}>
        {/* Left Column: Primary Details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Section: Basic Info */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
              <User className="text-primary w-5 h-5" />
              <h3 className="font-semibold text-lg">預約者詳情</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* User Type */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">用戶類型</label>
                <div className="flex gap-2">
                  <label className="cursor-pointer">
                    <input type="radio" name="user_type" className="peer sr-only" defaultChecked />
                    <div className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 peer-checked:bg-primary/10 peer-checked:border-primary peer-checked:text-primary transition-all text-sm font-medium">
                      職員
                    </div>
                  </label>
                  <label className="cursor-pointer">
                    <input type="radio" name="user_type" className="peer sr-only" />
                    <div className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 peer-checked:bg-primary/10 peer-checked:border-primary peer-checked:text-primary transition-all text-sm font-medium">
                      會員
                    </div>
                  </label>
                  <label className="cursor-pointer">
                    <input type="radio" name="user_type" className="peer sr-only" />
                    <div className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 peer-checked:bg-primary/10 peer-checked:border-primary peer-checked:text-primary transition-all text-sm font-medium">
                      外部人士
                    </div>
                  </label>
                </div>
              </div>
              
              {/* Name */}
              <div>
                <label htmlFor="booker_name" className="block text-sm font-medium text-slate-700 mb-1">預約者姓名</label>
                <input type="text" id="booker_name" placeholder="例如: 陳大文" className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-400 outline-none" />
              </div>
              
              {/* Contact */}
              <div>
                <label htmlFor="contact_number" className="block text-sm font-medium text-slate-700 mb-1">聯絡電話</label>
                <input type="tel" id="contact_number" placeholder="+852 1234 5678" className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-400 outline-none" />
              </div>
            </div>
          </div>

          {/* Section: Event Info */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
              <Calendar className="text-primary w-5 h-5" />
              <h3 className="font-semibold text-lg">活動詳情</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label htmlFor="activity_name" className="block text-sm font-medium text-slate-700 mb-1">活動名稱</label>
                <input type="text" id="activity_name" placeholder="例如: 長者健康工作坊" className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">類別</label>
                <div className="flex flex-wrap gap-2">
                  {['工作坊', '會議', '輔導', '內部'].map((cat, i) => (
                    <label key={cat} className="cursor-pointer">
                      <input type="checkbox" className="peer sr-only" defaultChecked={i === 0} />
                      <span className="px-3 py-1 rounded-full text-xs font-medium border border-slate-200 bg-white text-slate-600 peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary transition-colors">
                        {cat}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">描述 <span className="text-slate-400 font-normal">(選填)</span></label>
                <textarea id="description" rows={3} className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none outline-none"></textarea>
              </div>
            </div>
          </div>

          {/* Section: Room Selection Grid */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="text-primary w-5 h-5" />
                <h3 className="font-semibold text-lg">選擇房間</h3>
              </div>
              <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">2 間可用</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Room Card 1 (Selected) */}
              <label className="cursor-pointer group relative">
                <input type="radio" name="room_selection" className="peer sr-only" defaultChecked />
                <div className="absolute top-3 right-3 z-10 hidden peer-checked:block">
                  <CheckCircle className="text-primary bg-white rounded-full w-5 h-5" />
                </div>
                <div className="h-full rounded-xl border-2 border-slate-200 p-4 bg-white hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                  <div className="flex items-start justify-between mb-2">
                    <div className="bg-primary/10 text-primary p-2 rounded-lg">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full">容量: 20</span>
                  </div>
                  <h4 className="font-bold text-slate-800 mb-1">活動室 A</h4>
                  <p className="text-sm text-slate-500 mb-3">投影機, 白板, 冷氣</p>
                  <div className="flex items-center gap-1 text-xs text-green-600 font-medium">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span> 可預約
                  </div>
                </div>
              </label>

              {/* Room Card 2 */}
              <label className="cursor-pointer group relative">
                <input type="radio" name="room_selection" className="peer sr-only" />
                <div className="absolute top-3 right-3 z-10 hidden peer-checked:block">
                   <CheckCircle className="text-primary bg-white rounded-full w-5 h-5" />
                </div>
                <div className="h-full rounded-xl border-2 border-slate-200 p-4 bg-white hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                  <div className="flex items-start justify-between mb-2">
                    <div className="bg-slate-100 text-slate-500 p-2 rounded-lg">
                      <Users className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full">容量: 8</span>
                  </div>
                  <h4 className="font-bold text-slate-800 mb-1">輔導室 1</h4>
                  <p className="text-sm text-slate-500 mb-3">私人空間, 隔音, 沙發</p>
                  <div className="flex items-center gap-1 text-xs text-green-600 font-medium">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span> 可預約
                  </div>
                </div>
              </label>

              {/* Room Card 3 (Disabled/Booked) */}
              <div className="relative opacity-60 grayscale cursor-not-allowed">
                <div className="h-full rounded-xl border-2 border-slate-200 p-4 bg-slate-50">
                  <div className="flex items-start justify-between mb-2">
                    <div className="bg-slate-200 text-slate-400 p-2 rounded-lg">
                      <Mic2 className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-slate-400 bg-slate-200 px-2 py-1 rounded-full">容量: 50</span>
                  </div>
                  <h4 className="font-bold text-slate-600 mb-1">大禮堂</h4>
                  <p className="text-sm text-slate-400 mb-3">舞台, 音響系統, 講台</p>
                  <div className="flex items-center gap-1 text-xs text-red-500 font-medium">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span> 已被預約 (9:00 - 18:00)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Schedule & Summary */}
        <div className="space-y-6">
          {/* Date & Time Picker Card */}
          <div className="bg-white rounded-xl shadow-lg border-t-4 border-primary p-6 sticky top-24">
            <div className="flex items-center gap-2 mb-6">
              <Clock className="text-primary w-5 h-5" />
              <h3 className="font-semibold text-lg">日期與時間</h3>
            </div>
            
            {/* Date Picker Input */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">日期</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Calendar className="w-4 h-4" />
                </span>
                <input type="date" className="pl-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm outline-none" defaultValue="2023-10-27" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">開始時間</label>
                <input type="time" className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm outline-none" defaultValue="10:00" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">結束時間</label>
                <input type="time" className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm outline-none" defaultValue="12:00" />
              </div>
            </div>

            {/* Recurrence */}
            <div className="mb-6 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-slate-700">重複預約?</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" value="" className="sr-only peer" />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="hidden text-xs text-slate-500 mt-2 bg-slate-50 p-2 rounded">
                 每 <span className="font-bold text-primary">週</span> 的 <span className="font-bold">星期五</span> 重複
              </div>
            </div>

            {/* Summary Calculation */}
            <div className="bg-primary/5 rounded-lg p-4 border border-primary/10 mb-6">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-slate-500">持續時間</span>
                <span className="text-sm font-medium text-slate-800">2 小時</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500">房間</span>
                <span className="text-sm font-medium text-slate-800">活動室 A</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2">
                <span>確認預約</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button type="button" className="w-full bg-white text-slate-600 font-medium py-3 px-4 rounded-lg border border-slate-200 hover:bg-slate-50 transition-all">
                取消
              </button>
            </div>

            {/* Alert Box */}
            <div className="mt-4 flex gap-2 p-3 bg-yellow-50 text-yellow-800 rounded-lg text-xs items-start">
              <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p>請確保在使用時間結束前 5 分鐘清理房間。</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default NewBooking;