import { useState, useEffect } from 'react';
import { Play, Cpu, CheckCircle2, XCircle, Filter, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const mockContestants = [
  { id: 101, name: '张伟', region: '华北赛区', score: 92.5, status: 'pass', tags: ['动作极度标准', '爆发力强'] },
  { id: 102, name: '李娜', region: '华东赛区', score: 88.0, status: 'pass', tags: ['流畅度高'] },
  { id: 103, name: '王强', region: '西北赛区', score: 85.5, status: 'pass', tags: ['卡点精准'] },
  { id: 104, name: '赵敏', region: '华南赛区', score: 72.0, status: 'fail', tags: ['核心不稳', '节奏错乱'] },
  { id: 105, name: '孙悟空', region: '西南赛区', score: 95.0, status: 'pass', tags: ['神韵极佳', '完美复刻'] },
  { id: 106, name: '猪八戒', region: '西南赛区', score: 55.0, status: 'fail', tags: ['动作遗漏', '严重超时'] },
];

export default function AIScreening() {
  const [isScreening, setIsScreening] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [filterPassed, setFilterPassed] = useState(false);
  const [contestants, setContestants] = useState(mockContestants);

  const displayedContestants = filterPassed 
    ? contestants.filter(c => c.status === 'pass') 
    : contestants;

  const handleLoadMore = () => {
    const newId = contestants.length + 101;
    setContestants([...contestants, {
      id: newId,
      name: `选手${newId}`,
      region: '随机赛区',
      score: Math.floor(Math.random() * 40) + 60,
      status: Math.random() > 0.5 ? 'pass' : 'fail',
      tags: ['新加载']
    }]);
  };

  const startScreening = () => {
    setIsScreening(true);
    setProgress(0);
    setShowResults(false);
  };

  useEffect(() => {
    if (isScreening) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsScreening(false);
            setShowResults(true);
            return 100;
          }
          return prev + Math.floor(Math.random() * 15) + 5;
        });
      }, 500);
      return () => clearInterval(interval);
    }
  }, [isScreening]);

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-stone-800">AI 自动初筛引擎</h1>
          <p className="text-stone-500 mt-2">高通量、低成本过滤无效作品，精准推送优质选手</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-stone-500 mb-1">待处理视频总数</p>
          <p className="text-3xl font-bold text-stone-800 font-mono">1,248</p>
        </div>
      </div>

      {!showResults && !isScreening && (
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-12 flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 bg-stone-50 rounded-full flex items-center justify-center mb-6 border-8 border-stone-100">
            <Cpu className="w-10 h-10 text-stone-400" />
          </div>
          <h2 className="text-xl font-bold text-stone-800 mb-2">引擎已就绪</h2>
          <p className="text-stone-500 max-w-md mx-auto mb-8">
            系统将根据预设的“动作标准度、流畅度、卡点率”进行多维度自动评分，预计可减少 90% 的人工海选工作量。
          </p>
          <button 
            onClick={startScreening}
            className="px-8 py-3 bg-red-800 text-white font-bold rounded-full hover:bg-red-700 transition-all shadow-lg shadow-red-900/20 flex items-center gap-2 text-lg"
          >
            <Play className="w-5 h-5 fill-current" /> 开始批量初筛
          </button>
        </div>
      )}

      {isScreening && (
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-12 flex flex-col items-center justify-center text-center">
          <div className="relative w-32 h-32 mb-8">
            <svg className="w-full h-full animate-spin text-stone-200" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" />
              <circle cx="50" cy="50" r="45" fill="none" stroke="#b91c1c" strokeWidth="8" strokeDasharray="283" strokeDashoffset={283 - (283 * progress) / 100} className="transition-all duration-500 ease-out" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-2xl font-bold text-stone-800 font-mono">{progress}%</span>
            </div>
          </div>
          <h2 className="text-xl font-bold text-stone-800 mb-2 animate-pulse">正在进行骨骼点解析与比对...</h2>
          <p className="text-stone-500 font-mono text-sm">Processing video_id_8472.mp4 | 340/1248</p>
        </div>
      )}

      {showResults && (
        <div className="space-y-6 animate-in slide-in-from-bottom-8 duration-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200">
              <p className="text-sm text-stone-500 font-medium">处理完成</p>
              <p className="text-3xl font-bold text-stone-800 mt-1 font-mono">1,248</p>
            </div>
            <div className="bg-emerald-50 p-6 rounded-xl shadow-sm border border-emerald-100">
              <p className="text-sm text-emerald-700 font-medium">推送至复赛池 (得分 ≥ 80)</p>
              <p className="text-3xl font-bold text-emerald-800 mt-1 font-mono">124 <span className="text-sm font-normal opacity-70">约 10%</span></p>
            </div>
            <div className="bg-stone-100 p-6 rounded-xl shadow-sm border border-stone-200">
              <p className="text-sm text-stone-600 font-medium">已过滤无效/低分作品</p>
              <p className="text-3xl font-bold text-stone-800 mt-1 font-mono">1,124</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
            <div className="p-4 border-b border-stone-200 bg-stone-50 flex justify-between items-center">
              <h3 className="font-bold text-stone-800 flex items-center gap-2">
                初筛结果名单
              </h3>
              <button 
                onClick={() => setFilterPassed(!filterPassed)}
                className={cn(
                  "flex items-center gap-1 text-sm px-3 py-1.5 rounded border shadow-sm transition-colors",
                  filterPassed 
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
                    : "text-stone-600 hover:text-stone-900 bg-white border-stone-200"
                )}
              >
                <Filter className="w-4 h-4" /> {filterPassed ? '查看全部' : '仅看晋级'}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-stone-50 text-stone-500 border-b border-stone-200">
                  <tr>
                    <th className="px-6 py-3 font-medium">选手编号</th>
                    <th className="px-6 py-3 font-medium">姓名</th>
                    <th className="px-6 py-3 font-medium">赛区</th>
                    <th className="px-6 py-3 font-medium">AI 综合评分</th>
                    <th className="px-6 py-3 font-medium">AI 推荐标签</th>
                    <th className="px-6 py-3 font-medium text-right">状态</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {displayedContestants.sort((a, b) => b.score - a.score).map((c) => (
                    <tr key={c.id} className="hover:bg-stone-50 transition-colors group">
                      <td className="px-6 py-4 font-mono text-stone-500">#{c.id}</td>
                      <td className="px-6 py-4 font-medium text-stone-800">{c.name}</td>
                      <td className="px-6 py-4 text-stone-600">{c.region}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className={cn("font-bold font-mono", c.score >= 80 ? "text-emerald-600" : "text-stone-500")}>
                            {c.score.toFixed(1)}
                          </span>
                          <div className="w-16 h-1.5 bg-stone-100 rounded-full overflow-hidden">
                            <div 
                              className={cn("h-full", c.score >= 80 ? "bg-emerald-500" : "bg-stone-300")} 
                              style={{ width: `${c.score}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-1 flex-wrap">
                          {c.tags.map(tag => (
                            <span key={tag} className="px-2 py-0.5 bg-stone-100 text-stone-600 rounded text-xs border border-stone-200">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {c.status === 'pass' ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full text-xs font-medium border border-emerald-200">
                            <CheckCircle2 className="w-3.5 h-3.5" /> 晋级复赛
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-stone-500 bg-stone-100 px-2.5 py-1 rounded-full text-xs font-medium border border-stone-200">
                            <XCircle className="w-3.5 h-3.5" /> 已淘汰
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-stone-200 bg-stone-50 text-center">
              <button 
                onClick={handleLoadMore}
                className="text-sm text-stone-500 hover:text-stone-800 flex items-center justify-center gap-1 w-full py-2"
              >
                加载更多 <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
