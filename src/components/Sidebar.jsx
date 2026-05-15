import { useState } from 'react';
import { Users, MessageSquare, Crown, User, X } from 'lucide-react';

export default function Sidebar({ 
  isOpen, 
  onClose, 
  participants, 
  chatMessages, 
  onSendMessage, 
  isHost, 
  onMuteParticipant,
  onAssignRole,
  currentUserId
}) {
  const [activeTab, setActiveTab] = useState('participants'); // 'participants' or 'chat'
  const [newMessage, setNewMessage] = useState('');

  if (!isOpen) return null;

  const handleSend = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim());
      setNewMessage('');
    }
  };

  return (
    <div className="absolute right-0 top-0 bottom-20 w-80 bg-meet-blue-dark/95 border-l border-white/10 flex flex-col animate-slide-in shadow-2xl z-20">
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex justify-between items-center bg-meet-blue-light/50">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          {activeTab === 'participants' ? <Users className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
          {activeTab === 'participants' ? 'Participants' : 'Meeting Chat'}
        </h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10">
        <button 
          className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'participants' ? 'text-meet-saffron border-b-2 border-meet-saffron bg-meet-blue-light/30' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          onClick={() => setActiveTab('participants')}
        >
          Participants ({participants.length})
        </button>
        <button 
          className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'chat' ? 'text-meet-saffron border-b-2 border-meet-saffron bg-meet-blue-light/30' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          onClick={() => setActiveTab('chat')}
        >
          Chat
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        {activeTab === 'participants' && (
          <div className="space-y-4">
            {participants.map((p) => (
              <div key={p.id} className="flex flex-col p-2 rounded-lg hover:bg-white/5 transition-colors group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-meet-saffron to-yellow-400 flex items-center justify-center text-white font-bold text-xs">
                      {p.name ? p.name.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
                    </div>
                    <div>
                      <span className="text-sm text-gray-200 flex items-center gap-2">
                        {p.name || 'Unknown User'} 
                        {p.id === currentUserId && <span className="text-xs text-gray-400">(You)</span>}
                      </span>
                      {p.isHost && <span className="text-xs text-meet-saffron flex items-center gap-1"><Crown className="w-3 h-3"/> Host</span>}
                      {p.isCoHost && !p.isHost && <span className="text-xs text-yellow-500 flex items-center gap-1"><Crown className="w-3 h-3"/> Co-Host</span>}
                    </div>
                  </div>
                  {/* Host Controls */}
                  {isHost && p.id !== currentUserId && (
                    <button 
                      onClick={() => onMuteParticipant(p.id)}
                      className="text-xs px-2 py-1 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-colors"
                    >
                      Mute
                    </button>
                  )}
                </div>
                {/* Advanced Host Controls (visible on hover) */}
                {isHost && p.id !== currentUserId && (
                  <div className="mt-2 pt-2 border-t border-white/5 hidden group-hover:flex gap-2">
                    {!p.isCoHost && (
                      <button 
                        onClick={() => onAssignRole && onAssignRole(p.id, 'co-host')}
                        className="text-[10px] px-2 py-1 bg-meet-saffron/20 text-meet-saffron rounded hover:bg-meet-saffron/30 transition-colors"
                      >
                        Make Co-Host
                      </button>
                    )}
                    <button 
                      onClick={() => onAssignRole && onAssignRole(p.id, 'host')}
                      className="text-[10px] px-2 py-1 bg-meet-blue-light/50 text-white rounded hover:bg-white/20 transition-colors"
                    >
                      Make Admin/Host
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto space-y-4 pb-4">
              {chatMessages.length === 0 ? (
                <div className="text-center text-gray-500 text-sm mt-10">No messages yet. Start the conversation!</div>
              ) : (
                chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex flex-col ${msg.senderId === currentUserId ? 'items-end' : 'items-start'}`}>
                    <span className="text-xs text-gray-400 mb-1">{msg.senderName}</span>
                    <div className={`px-3 py-2 rounded-xl text-sm ${msg.senderId === currentUserId ? 'bg-meet-saffron text-white rounded-tr-none' : 'bg-meet-blue-light text-gray-200 rounded-tl-none'}`}>
                      {msg.text}
                    </div>
                  </div>
                ))
              )}
            </div>
            {/* Chat Input */}
            <form onSubmit={handleSend} className="pt-2 border-t border-white/10">
              <input 
                type="text" 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-meet-saffron/50 transition-colors"
              />
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
