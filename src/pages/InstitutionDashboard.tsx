import { 
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';

const activityData = [
  { 周期: '一', 活跃度: 85, 练习时长: 120 },
  { 周期: '二', 活跃度: 88, 练习时长: 135 },
  { 周期: '三', 活跃度: 92, 练习时长: 150 },
  { 周期: '四', 活跃度: 80, 练习时长: 110 },
  { 周期: '五', 活跃度: 95, 练习时长: 160 },
  { 周期: '六', 活跃度: 110, 练习时长: 210 },
  { 周期: '日', 活跃度: 105, 练习时长: 190 },
];

const actionAccuracyData = [
  { 招式: '起势', 达标率: 92 },
  { 招式: '云手', 达标率: 85 },
  { 招式: '十字步', 达标率: 58 },
  { 招式: '转身', 达标率: 76 },
  { 招式: '收势', 达标率: 88 },
];

export default function InstitutionDashboard() {
  return (
    <div className="max-w-6xl mx-auto space-y-16 animate-in fade-in duration-700">
      <div className="flex justify-between items-end border-b border-stone-200 pb-8">
        <div>
          <h1 className="text-4xl font-serif font-black text-ink tracking-widest">数据枢纽</h1>
          <p className="text-stone-500 mt-4 tracking-widest text-sm">洞察修习之境，明辨招式之理</p>
        </div>
        <div className="text-xs text-stone-400 tracking-widest font-serif">
          刻下更新
        </div>
      </div>

      {/* Minimalist KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="flex items-start gap-6 group">
          <div className="w-1 h-16 bg-stone-200 group-hover:bg-vermilion transition-colors duration-500" />
          <div>
            <p className="text-sm text-stone-500 tracking-widest mb-2 font-serif">整体活跃</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-serif font-bold text-ink">九二</span>
              <span className="text-lg text-stone-400 font-serif">分</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-start gap-6 group">
          <div className="w-1 h-16 bg-stone-200 group-hover:bg-vermilion transition-colors duration-500" />
          <div>
            <p className="text-sm text-stone-500 tracking-widest mb-2 font-serif">平均修习</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-serif font-bold text-ink">一四五</span>
              <span className="text-lg text-stone-400 font-serif">刻</span>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-6 group">
          <div className="w-1 h-16 bg-stone-200 group-hover:bg-vermilion transition-colors duration-500" />
          <div>
            <p className="text-sm text-stone-500 tracking-widest mb-2 font-serif">招式达标</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-serif font-bold text-ink">七八</span>
              <span className="text-lg text-stone-400 font-serif">分</span>
            </div>
          </div>
        </div>
      </div>

      {/* Elegant Alert */}
      <div className="relative p-8 border border-vermilion/20 bg-white/40 backdrop-blur-sm">
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-vermilion" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-vermilion" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-vermilion" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-vermilion" />
        
        <div className="flex items-start gap-6">
          <div className="w-8 h-8 rounded-full border border-vermilion flex items-center justify-center text-vermilion font-serif shrink-0">
            警
          </div>
          <div>
            <h3 className="text-ink font-serif font-bold text-lg tracking-widest">难点攻坚</h3>
            <p className="text-stone-600 mt-3 leading-relaxed tracking-wide">
              经 AI 洞察，当前四成学子于 <span className="text-vermilion font-bold mx-1 border-b border-vermilion/30">十字步</span> 环节准度不足六成。建议于下次授业时，着重拆解其重心流转之法。
            </p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 bg-ink rotate-45" />
            <h3 className="text-xl font-bold text-ink font-serif tracking-widest">修习走势</h3>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="周期" stroke="#a8a29e" fontSize={12} tickLine={false} axisLine={{ stroke: '#e7e5e4' }} />
                <YAxis stroke="#a8a29e" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', color: '#f7f5f0', border: 'none', borderRadius: '2px', fontFamily: '"Noto Serif SC", serif' }}
                  itemStyle={{ color: '#f7f5f0' }}
                />
                <Line type="monotone" dataKey="活跃度" stroke="#1a1a1a" strokeWidth={2} dot={{ r: 3, fill: '#1a1a1a' }} activeDot={{ r: 6, fill: '#E0432A', stroke: 'none' }} />
                <Line type="monotone" dataKey="练习时长" stroke="#a8a29e" strokeWidth={1} strokeDasharray="4 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 bg-vermilion rotate-45" />
            <h3 className="text-xl font-bold text-ink font-serif tracking-widest">招式准度</h3>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={actionAccuracyData} layout="vertical" margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="招式" type="category" stroke="#1a1a1a" fontSize={14} tickLine={false} axisLine={false} fontFamily='"Noto Serif SC", serif' />
                <Tooltip 
                  cursor={{fill: 'rgba(0,0,0,0.02)'}}
                  contentStyle={{ backgroundColor: '#1a1a1a', color: '#f7f5f0', border: 'none', borderRadius: '2px', fontFamily: '"Noto Serif SC", serif' }}
                />
                <Bar dataKey="达标率" barSize={12}>
                  {actionAccuracyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.达标率 < 60 ? '#E0432A' : '#1a1a1a'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
