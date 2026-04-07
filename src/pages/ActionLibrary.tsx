import { useState, useRef, useEffect } from 'react';
import { Play, Plus, Trash2, Save, Scissors } from 'lucide-react';

const videos = [
  { id: 1, title: '古典舞基训 - 剑舞起势', duration: '03:45', author: '张大师', cover: 'https://images.unsplash.com/photo-1551636898-47668aa61de2?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://v26.douyinvod.com/9373f0a6642aafd225a148af3364f324/69d23c01/video/tos/cn/tos-cn-ve-15c000-ce/oAXZ8BJI5PaPl1EaTH382AhViiX13MQA0IuN9/?a=1128&ch=0&cr=0&dr=0&er=0&cd=0%7C0%7C0%7C0&cv=1&br=1464&bt=1464&cs=2&ft=ahhJkQQqUnXfmoZmo0OW_QYaUqiXMu4RkVJE-PTMIbPD-Ipz&mime_type=video_mp4&qs=15&rc=M2UzNWc8ZjRoZTw5OmU2ZUBpM3d5OHM5cnZ3NTMzbGkzNEBjYGMvNTMyXzMxYWFjNF8wYSNvX15yMmQ0NDNhLS1kLWJzcw%3D%3D&btag=c0000e000a0000&cc=2a&cquery=100y&dy_q=1775381950&feature_id=10cf95ef75b4f3e7eac623e4ea0ea691&l=2026040517391018FD33A4AF8472CF914E&req_cdn_type=.mp4' },
  { id: 2, title: '社火表演 - 击鼓基本功', duration: '05:20', author: '李传承人', cover: 'https://images.unsplash.com/photo-1510827220565-c6a086d66566?auto=format&fit=crop&w=800&q=80' },
  { id: 3, title: '民族舞 - 傣族孔雀舞手势', duration: '02:15', author: '王老师', cover: 'https://images.unsplash.com/photo-1583524505974-6facd53f4597?auto=format&fit=crop&w=800&q=80' },
];

const initialMarkers = [
  { id: 1, name: '起势', start: 10, end: 25 },
  { id: 2, name: '云手', start: 30, end: 45 },
  { id: 3, name: '转身', start: 50, end: 65 },
];

export default function ActionLibrary() {
  const [videoList, setVideoList] = useState(videos);
  const [selectedVideo, setSelectedVideo] = useState(videos[0]);
  const [markers, setMarkers] = useState(initialMarkers);
  const [isPlaying, setIsPlaying] = useState(true);
  const [toastMsg, setToastMsg] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => setIsPlaying(false));
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying, selectedVideo]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2000);
  };

  const handleAddVideo = () => {
    const newVideo = {
      id: Date.now(),
      title: '新上传示范视频',
      duration: '00:00',
      author: '当前用户',
      cover: 'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?auto=format&fit=crop&w=800&q=80'
    };
    setVideoList([newVideo, ...videoList]);
    showToast('视频上传成功');
  };

  const handleAddMarker = () => {
    setMarkers([...markers, { id: Date.now(), name: '新动作片段', start: 0, end: 15 }]);
    showToast('已添加新片段');
  };

  const handleDeleteMarker = (id: number) => {
    setMarkers(markers.filter(m => m.id !== id));
    showToast('片段已删除');
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6 animate-in fade-in duration-500">
      {/* Video List */}
      <div className="w-80 bg-white rounded-xl shadow-sm border border-stone-200 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-stone-200 bg-stone-50 flex justify-between items-center">
          <h2 className="font-serif font-bold text-lg text-stone-800">标准示范库</h2>
          <button onClick={handleAddVideo} className="p-1.5 bg-red-800 text-white rounded-md hover:bg-red-700 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {videoList.map(video => (
            <div 
              key={video.id}
              onClick={() => setSelectedVideo(video)}
              className={`p-3 rounded-lg border cursor-pointer transition-all ${
                selectedVideo.id === video.id 
                  ? 'bg-red-50 border-red-200 shadow-sm' 
                  : 'bg-white border-stone-100 hover:border-stone-300'
              }`}
            >
              <div className="aspect-video bg-stone-900 rounded-md mb-2 relative group overflow-hidden">
                <img src={video.cover} alt="" className="w-full h-full object-cover opacity-70 group-hover:opacity-50 transition-opacity" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="w-8 h-8 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                </div>
                <div className="absolute bottom-1 right-1 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded">
                  {video.duration}
                </div>
              </div>
              <h3 className="font-medium text-stone-800 text-sm truncate">{video.title}</h3>
              <p className="text-xs text-stone-500 mt-1">示范: {video.author}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Atomic Setting Area */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden flex flex-col h-full">
          <div className="p-4 border-b border-stone-200 flex justify-between items-center bg-stone-50">
            <div>
              <h2 className="font-serif font-bold text-xl text-stone-800">{selectedVideo.title}</h2>
              <p className="text-sm text-stone-500 mt-1">原子化动作拆解与标准设定</p>
            </div>
            <button onClick={() => showToast('标准包已保存')} className="flex items-center gap-2 px-4 py-2 bg-stone-800 text-white rounded-lg hover:bg-stone-700 transition-colors text-sm font-medium">
              <Save className="w-4 h-4" /> 保存标准包
            </button>
          </div>

          <div className="flex-1 p-6 flex flex-col gap-6 overflow-y-auto">
            {/* Video Player Mock */}
            <div className="w-full aspect-video bg-stone-900 rounded-xl relative overflow-hidden shadow-inner">
              {selectedVideo.videoUrl ? (
                <video 
                  ref={videoRef}
                  src={selectedVideo.videoUrl} 
                  className="w-full h-full object-cover opacity-80"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ) : (
                <img src={selectedVideo.cover} alt="" className="w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
              )}
              <div className="absolute inset-0 flex items-center justify-center">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  {isPlaying ? <div className="w-6 h-6 border-l-4 border-r-4 border-white"></div> : <Play className="w-8 h-8 text-white ml-1" />}
                </button>
              </div>
              
              {/* Timeline Mock */}
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/80 to-transparent p-4 flex items-end">
                <div className="w-full h-2 bg-stone-600/50 rounded-full relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-red-600 rounded-full"></div>
                  <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-md cursor-pointer"></div>
                  
                  {/* Markers on timeline */}
                  {markers.map(marker => (
                    <div 
                      key={marker.id}
                      className="absolute top-1/2 -translate-y-1/2 h-3 bg-amber-400/80 rounded-sm border border-amber-200"
                      style={{ left: `${marker.start}%`, width: `${marker.end - marker.start}%` }}
                    >
                      <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-white whitespace-nowrap bg-black/50 px-1 rounded">
                        {marker.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Markers List */}
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-stone-800 flex items-center gap-2">
                  <Scissors className="w-4 h-4 text-stone-500" /> 原子动作片段
                </h3>
                <button onClick={handleAddMarker} className="text-sm text-red-700 font-medium hover:text-red-800">
                  + 添加片段
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {markers.map((marker, index) => (
                  <div key={marker.id} className="bg-white p-3 rounded-lg border border-stone-200 shadow-sm flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-stone-100 text-stone-500 flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-stone-800 text-sm">{marker.name}</p>
                        <p className="text-xs text-stone-500 font-mono">{`00:${marker.start} - 00:${marker.end}`}</p>
                      </div>
                    </div>
                    <button onClick={() => handleDeleteMarker(marker.id)} className="text-stone-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <p className="text-xs text-stone-500 mt-4 italic">
                * 提示：标记的原子动作将作为 C 端 AI 评分的比对基准。
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-stone-800 text-white px-6 py-3 rounded-full shadow-lg font-medium animate-in slide-in-from-bottom-4 fade-in duration-300 z-50">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
