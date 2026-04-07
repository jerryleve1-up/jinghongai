import React, { useState } from 'react';
import { Calendar, Users, Target, Save, CheckCircle2, Plus } from 'lucide-react';

export default function CompetitionConfig() {
  const [isSaved, setIsSaved] = useState(false);
  const [isDraftSaved, setIsDraftSaved] = useState(false);
  const [packages, setPackages] = useState([
    { id: 1, title: '社火表演 - 击鼓基本功', count: 5, duration: '05:20', tags: ['起鼓', '转身击', '...'] }
  ]);

  const handleAddPackage = () => {
    setPackages([...packages, { 
      id: Date.now(), 
      title: '古典舞基训 - 剑舞起势', 
      count: 3, 
      duration: '03:45', 
      tags: ['起势', '云手'] 
    }]);
  };

  const handleSaveDraft = () => {
    setIsDraftSaved(true);
    setTimeout(() => setIsDraftSaved(false), 3000);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-stone-800">赛事发布与配置中心</h1>
        <p className="text-stone-500 mt-2">自定义赛事规则，关联 AI 评分标准包</p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* Basic Info */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
          <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2 border-b border-stone-100 pb-4">
            <span className="w-8 h-8 rounded-lg bg-red-50 text-red-700 flex items-center justify-center">1</span>
            基本信息
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-stone-700">赛事名称</label>
              <input 
                type="text" 
                defaultValue="2026年全国非遗舞蹈（社火）青年选拔赛"
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-800/20 focus:border-red-800 transition-all font-medium text-stone-800"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-stone-700 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-stone-400" /> 报名开始时间
              </label>
              <input 
                type="date" 
                defaultValue="2026-05-01"
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-800/20 focus:border-red-800 transition-all text-stone-800"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-stone-700 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-stone-400" /> 报名截止时间
              </label>
              <input 
                type="date" 
                defaultValue="2026-06-15"
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-800/20 focus:border-red-800 transition-all text-stone-800"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-stone-700 flex items-center gap-2">
                <Users className="w-4 h-4 text-stone-400" /> 赛事组别设置
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 p-3 border border-stone-200 rounded-lg cursor-pointer hover:bg-stone-50 flex-1">
                  <input type="checkbox" defaultChecked className="w-4 h-4 text-red-700 rounded focus:ring-red-700" />
                  <span className="font-medium text-stone-700">新手组 (业余爱好者)</span>
                </label>
                <label className="flex items-center gap-2 p-3 border border-stone-200 rounded-lg cursor-pointer hover:bg-stone-50 flex-1">
                  <input type="checkbox" defaultChecked className="w-4 h-4 text-red-700 rounded focus:ring-red-700" />
                  <span className="font-medium text-stone-700">专业组 (专业院校/传承人)</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* AI Standards */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
          <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2 border-b border-stone-100 pb-4">
            <span className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center">2</span>
            AI 评分标准关联
          </h2>
          
          <div className="space-y-6">
            <p className="text-sm text-stone-500">
              指定参赛者必须使用的“标准动作包”，以确保 AI 评分基准的统一性。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {packages.map(pkg => (
                <div key={pkg.id} className="border-2 border-red-700 bg-red-50/30 p-4 rounded-xl relative">
                  <div className="absolute top-4 right-4 text-red-700">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <Target className="w-8 h-8 text-red-700 mb-3" />
                  <h3 className="font-bold text-stone-800">{pkg.title}</h3>
                  <p className="text-xs text-stone-500 mt-1">包含 {pkg.count} 个原子动作，总时长 {pkg.duration}</p>
                  <div className="mt-4 flex gap-2">
                    {pkg.tags.map((tag, i) => (
                      <span key={i} className="px-2 py-1 bg-white border border-stone-200 rounded text-xs text-stone-600">{tag}</span>
                    ))}
                  </div>
                </div>
              ))}

              <div 
                onClick={handleAddPackage}
                className="border border-stone-200 hover:border-stone-300 bg-white p-4 rounded-xl cursor-pointer transition-colors flex flex-col items-center justify-center text-stone-400 hover:text-stone-600 hover:bg-stone-50"
              >
                <Plus className="w-8 h-8 mb-2" />
                <span className="font-medium text-sm">添加标准动作包</span>
              </div>
            </div>

            <div className="bg-stone-50 p-4 rounded-lg border border-stone-200">
              <h4 className="font-medium text-stone-800 text-sm mb-3">AI 评分权重设置</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-stone-600">动作标准度</span>
                    <span className="font-medium text-stone-800">50%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 w-1/2"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-stone-600">流畅度</span>
                    <span className="font-medium text-stone-800">30%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 w-[30%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-stone-600">卡点率 (节奏)</span>
                    <span className="font-medium text-stone-800">20%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-400 w-[20%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <button 
            type="button" 
            onClick={handleSaveDraft}
            className="px-6 py-2.5 border border-stone-200 text-stone-600 font-medium rounded-lg hover:bg-stone-50 transition-colors flex items-center gap-2"
          >
            {isDraftSaved ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : null}
            {isDraftSaved ? '已存草稿' : '存为草稿'}
          </button>
          <button 
            type="submit" 
            className="px-6 py-2.5 bg-stone-900 text-white font-medium rounded-lg hover:bg-stone-800 transition-colors flex items-center gap-2"
          >
            {isSaved ? <CheckCircle2 className="w-5 h-5" /> : <Save className="w-5 h-5" />}
            {isSaved ? '已发布' : '发布赛事'}
          </button>
        </div>
      </form>
    </div>
  );
}
