import { Mic, MicOff, Video, VideoOff, MonitorUp, Users, MessageSquare, PhoneOff, Download, Share2 } from 'lucide-react';

export default function ControlBar({
  isAudioMuted,
  isVideoMuted,
  isScreenSharing,
  onToggleAudio,
  onToggleVideo,
  onToggleScreenShare,
  onToggleSidebar,
  onLeave,
  isHost,
  onExportCSV,
  onShare
}) {
  return (
    <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 sm:gap-4 bg-meet-blue-dark/90 backdrop-blur-xl border border-white/10 px-3 sm:px-6 py-2 sm:py-3 rounded-2xl shadow-2xl max-w-[95vw] overflow-x-auto hide-scrollbar">
      
      {/* Audio Toggle */}
      <button 
        onClick={onToggleAudio}
        className={`p-2 sm:p-3 flex-shrink-0 rounded-xl transition-all duration-300 ${isAudioMuted ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' : 'bg-white/10 text-white hover:bg-white/20'}`}
        title={isAudioMuted ? "Unmute" : "Mute"}
      >
        {isAudioMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
      </button>

      {/* Video Toggle */}
      <button 
        onClick={onToggleVideo}
        className={`p-2 sm:p-3 flex-shrink-0 rounded-xl transition-all duration-300 ${isVideoMuted ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' : 'bg-white/10 text-white hover:bg-white/20'}`}
        title={isVideoMuted ? "Start Video" : "Stop Video"}
      >
        {isVideoMuted ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
      </button>

      <div className="hidden sm:block w-px h-8 bg-white/10 mx-1"></div>

      {/* Screen Share */}
      <button 
        onClick={onToggleScreenShare}
        className={`p-2 sm:p-3 flex-shrink-0 rounded-xl transition-all duration-300 ${isScreenSharing ? 'bg-meet-saffron/20 text-meet-saffron' : 'bg-white/10 text-white hover:bg-white/20'}`}
        title="Share Screen"
      >
        <MonitorUp className="w-5 h-5" />
      </button>

      {/* Share to WhatsApp */}
      <button 
        onClick={onShare}
        className="p-2 sm:p-3 flex-shrink-0 rounded-xl bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-all duration-300 shadow-lg shadow-green-500/10"
        title="Share to WhatsApp / Copy Invite"
      >
        <Share2 className="w-5 h-5" />
      </button>

      {/* Participants List */}
      <button 
        onClick={() => onToggleSidebar('participants')}
        className="p-2 sm:p-3 flex-shrink-0 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all duration-300"
        title="Participants"
      >
        <Users className="w-5 h-5" />
      </button>

      {/* Chat */}
      <button 
        onClick={() => onToggleSidebar('chat')}
        className="p-2 sm:p-3 flex-shrink-0 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all duration-300"
        title="Chat"
      >
        <MessageSquare className="w-5 h-5" />
      </button>

      {/* Host Controls */}
      {isHost && (
        <>
          <div className="hidden sm:block w-px h-8 bg-white/10 mx-1"></div>
          <button 
            onClick={onExportCSV}
            className="p-2 sm:p-3 flex-shrink-0 rounded-xl bg-meet-saffron/20 text-meet-saffron hover:bg-meet-saffron/30 transition-all duration-300 flex items-center gap-2"
            title="Export Admin CSV"
          >
            <Download className="w-5 h-5" />
            <span className="text-sm font-medium hidden md:block">CSV</span>
          </button>
        </>
      )}

      <div className="hidden sm:block w-px h-8 bg-white/10 mx-1"></div>

      {/* Leave Meeting */}
      <button 
        onClick={onLeave}
        className="px-4 py-2 sm:px-6 sm:py-3 flex-shrink-0 rounded-xl bg-red-600 hover:bg-red-700 text-white font-medium transition-all duration-300 shadow-lg shadow-red-500/20 flex items-center gap-2"
      >
        <PhoneOff className="w-5 h-5" />
        <span className="hidden sm:block">Leave</span>
      </button>

    </div>
  );
}
