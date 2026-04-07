import { useState, useEffect } from 'react';
import { 
  Play, Pause, SkipBack, SkipForward, Maximize, 
  Activity, Zap, Target, Check, AlertCircle, Eye
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ExpertReview() {
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(92);
  const [videoProgress, setVideoProgress] = useState(33);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setVideoProgress(p => p >= 100 ? 0 : p + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleSubmit = () => {
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6 animate-in fade-in duration-500">
      {/* Video Player Area */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="bg-stone-900 rounded-2xl overflow-hidden shadow-xl relative flex-1 border border-stone-800">
          {/* Main Video */}
          <img 
            src="https://images.unsplash.com/photo-1583524505974-6facd53f4597?auto=format&fit=crop&w=1280&q=80" 
            alt="Contestant Video" 
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          
          {/* Skeleton Overlay Simulation */}
          {showSkeleton && (
            <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
              <svg className="w-full h-full opacity-60" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Simulated skeleton lines */}
                <line x1="50" y1="20" x2="50" y2="40" stroke="#00ff00" strokeWidth="0.5" />
                <line x1="50" y1="40" x2="40" y2="60" stroke="#00ff00" strokeWidth="0.5" />
                <line x1="50" y1="40" x2="60" y2="60" stroke="#00ff00" strokeWidth="0.5" />
                <line x1="50" y1="30" x2="35" y2="45" stroke="#00ff00" strokeWidth="0.5" />
                <line x1="50" y1="30" x2="65" y2="45" stroke="#00ff00" strokeWidth="0.5" />
                <circle cx="50" cy="15" r="3" fill="#00ff00" />
                
                {/* Standard reference skeleton (red) */}
                <line x1="52" y1="20" x2="52" y2="40" stroke="#ff0000" strokeWidth="0.3" strokeDasharray="1 1" />
                <line x1="52" y1="40" x2="42" y2="60" stroke="#ff0000" strokeWidth="0.3" strokeDasharray="1 1" />
                <line x1="52" y1="40" x2="62" y2="60" stroke="#ff0000" strokeWidth="0.3" strokeDasharray="1 1" />
                <circle cx="52" cy="15" r="3" fill="none" stroke="#ff0000" strokeWidth="0.3" strokeDasharray="1 1" />
              </svg>
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-2 border border-white/10">
                <div className="w-2 h-2 rounded-full bg-green-500"></div> 选手骨骼
                <div className="w-2 h-2 rounded-full bg-red-500 ml-2"></div> 标准参考
              </div>
            </div>
          )}

          {/* Controls Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 pt-20">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-white font-mono text-sm">01:24 / 03:45</div>
              <div className="flex-1 h-1.5 bg-white/20 rounded-full relative cursor-pointer group">
                <div className="absolute left-0 top-0 bottom-0 bg-red-600 rounded-full transition-all duration-1000 ease-linear" style={{ width: `${videoProgress}%` }}></div>
                <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-1000 ease-linear" style={{ left: `${videoProgress}%` }}></div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button className="text-white hover:text-red-500 transition-colors">
                  <SkipBack className="w-6 h-6" />
                </button>
                <button 
                  className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:bg-stone-200 transition-colors"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                </button>
                <button className="text-white hover:text-red-500 transition-colors">
                  <SkipForward className="w-6 h-6" />
                </button>
              </div>
              
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setShowSkeleton(!showSkeleton)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors border",
                    showSkeleton 
                      ? "bg-red-600/20 text-red-400 border-red-500/50" 
                      : "bg-white/10 text-white border-white/20 hover:bg-white/20"
                  )}
                >
                  <Eye className="w-4 h-4" /> 骨骼线对比
                </button>
                <button className="text-white hover:text-stone-300 transition-colors">
                  <Maximize className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Expert Scoring Panel */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-stone-800 text-lg">专家最终裁定</h3>
            <p className="text-sm text-stone-500">结合 AI 数据与人工经验给出最终得分</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <input 
                type="number" 
                value={score}
                onChange={(e) => setScore(Number(e.target.value))}
                className="w-20 text-center text-2xl font-bold font-mono text-stone-800 border-b-2 border-stone-300 focus:border-red-800 focus:outline-none pb-1" 
              />
              <span className="text-stone-500 font-medium">分</span>
            </div>
            <button 
              onClick={handleSubmit}
              className={cn(
                "px-8 py-3 font-bold rounded-lg transition-colors flex items-center gap-2",
                isSubmitted ? "bg-emerald-600 text-white hover:bg-emerald-700" : "bg-stone-900 text-white hover:bg-stone-800"
              )}
            >
              <Check className="w-5 h-5" /> {isSubmitted ? '已提交' : '提交裁定'}
            </button>
          </div>
        </div>
      </div>

      {/* AI Metrics Sidebar */}
      <div className="w-80 bg-white rounded-2xl shadow-sm border border-stone-200 flex flex-col overflow-hidden">
        <div className="p-5 border-b border-stone-200 bg-stone-50">
          <div className="flex justify-between items-start mb-1">
            <h2 className="font-serif font-bold text-xl text-stone-800">选手 #101</h2>
            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded border border-emerald-200">
              AI 推荐晋级
            </span>
          </div>
          <p className="text-sm text-stone-500">张伟 · 华北赛区</p>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <div>
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-4">AI 实时量化指标</h3>
            
            <div className="space-y-5">
              {/* Metric 1 */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <div className="flex items-center gap-2 text-stone-700 font-medium">
                    <Target className="w-4 h-4 text-indigo-600" /> 动作标准度
                  </div>
                  <div className="text-xl font-bold font-mono text-stone-800">94<span className="text-sm font-normal text-stone-500">%</span></div>
                </div>
                <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 w-[94%]"></div>
                </div>
                <p className="text-xs text-indigo-600 mt-1.5 font-medium">超越 92% 参赛者</p>
              </div>

              {/* Metric 2 */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <div className="flex items-center gap-2 text-stone-700 font-medium">
                    <Activity className="w-4 h-4 text-emerald-600" /> 核心稳定性
                  </div>
                  <div className="text-xl font-bold font-mono text-stone-800">Top 5<span className="text-sm font-normal text-stone-500">%</span></div>
                </div>
                <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[95%]"></div>
                </div>
                <p className="text-xs text-emerald-600 mt-1.5 font-medium">重心偏移极小</p>
              </div>

              {/* Metric 3 */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <div className="flex items-center gap-2 text-stone-700 font-medium">
                    <Zap className="w-4 h-4 text-amber-500" /> 节奏吻合度
                  </div>
                  <div className="text-xl font-bold font-mono text-stone-800">98<span className="text-sm font-normal text-stone-500">%</span></div>
                </div>
                <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 w-[98%]"></div>
                </div>
                <p className="text-xs text-amber-600 mt-1.5 font-medium">卡点极其精准</p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-stone-100">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-4">AI 扣分项分析</h3>
            <div className="bg-red-50 border border-red-100 rounded-lg p-3 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-red-800">02:15 转身动作</p>
                <p className="text-xs text-red-600 mt-1">
                  手臂高度低于标准线约 15 度，导致整体姿态略显局促。建议扣除 1-2 分。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
