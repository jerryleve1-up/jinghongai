import { useState } from 'react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip
} from 'recharts';
import { Search, User, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const students = [
  { id: 1, name: '林婉儿', class: '古典舞进阶班', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80' },
  { id: 2, name: '苏沐橙', class: '古典舞进阶班', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80' },
  { id: 3, name: '唐柔', class: '古典舞基础班', avatar: 'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=150&q=80' },
  { id: 4, name: '陈果', class: '古典舞基础班', avatar: 'https://images.unsplash.com/photo-1599842057874-37393e9342df?auto=format&fit=crop&w=150&q=80' },
  { id: 5, name: '叶修', class: '社火传承队', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80' },
];

const radarData = [
  { subject: '节奏感', A: 85, fullMark: 100 },
  { subject: '柔韧度', A: 90, fullMark: 100 },
  { subject: '动作准确度', A: 78, fullMark: 100 },
  { subject: '爆发力', A: 65, fullMark: 100 },
  { subject: '稳定性', A: 82, fullMark: 100 },
  { subject: '神韵', A: 88, fullMark: 100 },
];

const growthData = [
  { month: '1月', 时长: 20, 准确率: 60 },
  { month: '2月', 时长: 35, 准确率: 65 },
  { month: '3月', 时长: 45, 准确率: 72 },
  { month: '4月', 时长: 60, 准确率: 78 },
  { month: '5月', 时长: 80, 准确率: 85 },
  { month: '6月', 时长: 95, 准确率: 88 },
];

export default function StudentProfiles() {
  const [selectedStudent, setSelectedStudent] = useState(students[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6 animate-in fade-in duration-500">
      {/* Student List Sidebar */}
      <div className="w-80 bg-white rounded-xl shadow-sm border border-stone-200 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-stone-200 bg-stone-50">
          <h2 className="font-serif font-bold text-lg text-stone-800 mb-4">学员列表</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input 
              type="text" 
              placeholder="搜索学员姓名..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-800/20 focus:border-red-800 transition-all"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredStudents.length === 0 ? (
            <div className="p-4 text-center text-sm text-stone-500">未找到匹配学员</div>
          ) : filteredStudents.map(student => (
            <button
              key={student.id}
              onClick={() => setSelectedStudent(student)}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors",
                selectedStudent.id === student.id 
                  ? "bg-red-50 border border-red-100" 
                  : "hover:bg-stone-50 border border-transparent"
              )}
            >
              <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full object-cover border border-stone-200" />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-stone-800 truncate">{student.name}</p>
                <p className="text-xs text-stone-500 truncate">{student.class}</p>
              </div>
              <ChevronRight className={cn(
                "w-4 h-4 transition-transform",
                selectedStudent.id === student.id ? "text-red-700" : "text-stone-300"
              )} />
            </button>
          ))}
        </div>
      </div>

      {/* Main Profile Area */}
      <div className="flex-1 flex flex-col gap-6 overflow-y-auto">
        {/* Header Info */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 flex items-center gap-6">
          <img src={selectedStudent.avatar} alt={selectedStudent.name} className="w-24 h-24 rounded-full object-cover border-4 border-stone-50 shadow-md" />
          <div>
            <h1 className="text-3xl font-serif font-bold text-stone-800">{selectedStudent.name}</h1>
            <p className="text-stone-500 mt-1 flex items-center gap-2">
              <User className="w-4 h-4" /> {selectedStudent.class}
            </p>
            <div className="flex gap-4 mt-4">
              <div className="px-3 py-1 bg-stone-100 rounded-full text-sm text-stone-600 font-medium">
                入学时长: 6个月
              </div>
              <div className="px-3 py-1 bg-stone-100 rounded-full text-sm text-stone-600 font-medium">
                累计练习: 335小时
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Radar Chart */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200">
            <h3 className="text-lg font-bold text-stone-800 mb-2 font-serif">六维技能雷达图</h3>
            <p className="text-sm text-stone-500 mb-6">基于C端回传数据实时生成</p>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b5563', fontSize: 12, fontWeight: 500 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9ca3af', fontSize: 10 }} />
                  <Radar name={selectedStudent.name} dataKey="A" stroke="#b91c1c" fill="#b91c1c" fillOpacity={0.3} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Growth Curve */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200">
            <h3 className="text-lg font-bold text-stone-800 mb-2 font-serif">成长曲线</h3>
            <p className="text-sm text-stone-500 mb-6">练习时长与动作准确率变化趋势</p>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                  <XAxis dataKey="month" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="left" stroke="#4338ca" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="right" orientation="right" stroke="#0f766e" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line yAxisId="left" type="monotone" dataKey="时长" name="练习时长(h)" stroke="#4338ca" strokeWidth={3} dot={{ r: 4 }} />
                  <Line yAxisId="right" type="monotone" dataKey="准确率" name="准确率(%)" stroke="#0f766e" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
