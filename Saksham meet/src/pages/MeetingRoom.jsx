import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { JitsiMeeting } from '@jitsi/react-sdk';
import { Loader2 } from 'lucide-react';
import ControlBar from '../components/ControlBar';
import Sidebar from '../components/Sidebar';
import { exportParticipantsToCSV } from '../utils/csvExport';

export default function MeetingRoom() {
  const { id } = useParams();
  const location = useLocation();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  
  // Custom UI State
  const [api, setApi] = useState(null);
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [participants, setParticipants] = useState([]);
  const [chatMessages, setChatMessages] = useState([]);
  
  // Ref to track all historical participants for CSV
  const participantsLog = useRef({});

  // Determine if this user is the Host (the one who clicked Create Meeting)
  // or a Co-Host if granted later.
  const initialIsHost = location.state?.isHost || false;
  const [isHost, setIsHost] = useState(initialIsHost); 

  useEffect(() => {
    // Simulate fetching meeting config
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, [id]);

  const handleApiReady = (externalApi) => {
    setApi(externalApi);

    // Initial State
    setParticipants([{
      id: 'local',
      name: currentUser?.displayName || 'Me',
      isHost: isHost,
      joinedAt: Date.now()
    }]);

    // Record local user in log
    participantsLog.current['local'] = {
      id: 'local',
      name: currentUser?.displayName || 'Me',
      joinedAt: Date.now(),
      leftAt: null
    };

    // Event Listeners
    externalApi.addListener('participantJoined', (participant) => {
      setParticipants(prev => [...prev, { ...participant, joinedAt: Date.now() }]);
      
      // Update Log
      participantsLog.current[participant.id] = {
        id: participant.id,
        name: participant.formattedDisplayName || participant.displayName,
        joinedAt: Date.now(),
        leftAt: null
      };
    });

    externalApi.addListener('participantLeft', (participant) => {
      setParticipants(prev => prev.filter(p => p.id !== participant.id));
      
      // Update Log
      if (participantsLog.current[participant.id]) {
        participantsLog.current[participant.id].leftAt = Date.now();
      }
    });

    externalApi.addListener('audioMuteStatusChanged', ({ muted }) => {
      setIsAudioMuted(muted);
    });

    externalApi.addListener('videoMuteStatusChanged', ({ muted }) => {
      setIsVideoMuted(muted);
    });

    externalApi.addListener('screenSharingStatusChanged', ({ on }) => {
      setIsScreenSharing(on);
    });

    externalApi.addListener('incomingMessage', (msg) => {
      setChatMessages(prev => [...prev, {
        senderId: msg.from,
        senderName: msg.nick,
        text: msg.message,
        timestamp: Date.now()
      }]);
    });
  };

  const toggleAudio = () => api?.executeCommand('toggleAudio');
  const toggleVideo = () => api?.executeCommand('toggleVideo');
  const toggleScreenShare = () => api?.executeCommand('toggleShareScreen');
  
  const handleLeave = () => {
    if (api) {
      api.dispose();
    }
    navigate('/');
  };

  const handleToggleSidebar = (tab) => {
    if (isSidebarOpen) {
      setIsSidebarOpen(false);
    } else {
      setIsSidebarOpen(true);
      // Wait a tick for it to open, then we can set active tab inside it if we lifted state, 
      // but here we just open it.
    }
  };

  const handleSendMessage = (text) => {
    // Send to Jitsi
    api?.executeCommand('sendChatMessage', text, '', true);
    // Also add to local state immediately
    setChatMessages(prev => [...prev, {
      senderId: 'local',
      senderName: currentUser?.displayName || 'Me',
      text,
      timestamp: Date.now()
    }]);
  };

  const handleMuteParticipant = (participantId) => {
    // Jitsi IFrame API doesn't have a direct "mute specific user" easily without being a moderator.
    // However, we can try to mute them or mute everyone.
    // In free jitsi, any participant can actually mute another participant via 'muteEveryone' 
    // or by custom commands if supported.
    // Let's just mute everyone for now as a fallback if specific mute fails.
    if (confirm("Mute everyone else in the call?")) {
      api?.executeCommand('muteEveryone');
    }
  };

  const handleAssignRole = (participantId, role) => {
    setParticipants(prev => prev.map(p => {
      if (p.id === participantId) {
        if (role === 'host') return { ...p, isHost: true, isCoHost: true };
        if (role === 'co-host') return { ...p, isCoHost: true };
      }
      return p;
    }));
    alert(`Participant role updated to ${role}.`);
  };

  const handleShare = async () => {
    const shareData = {
      title: 'SakshamMeet Satsang',
      text: `Hare Krishna! 🙏\nPlease join the live spiritual gathering.\n\nMeeting ID: ${id}\n\nClick the link to join directly: `,
      url: window.location.href
    };
    
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      // Fallback for desktop browsers without native share
      navigator.clipboard.writeText(`${shareData.text}${shareData.url}`);
      alert("Meeting invitation copied to clipboard! You can paste this in WhatsApp or any other chat.");
    }
  };

  const handleExportCSV = () => {
    const data = Object.values(participantsLog.current);
    exportParticipantsToCSV(data);
  };

  if (isLoading) {
    return (
      <div className="h-screen bg-meet-blue-dark flex flex-col items-center justify-center text-white">
        <Loader2 className="w-12 h-12 animate-spin text-meet-saffron mb-4" />
        <p className="text-lg">Preparing your secure meeting environment...</p>
      </div>
    );
  }

  return (
    <div className="h-screen bg-meet-blue-dark relative overflow-hidden flex">
      {/* Top Bar Overlay */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10 pointer-events-none">
        <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-lg pointer-events-auto border border-white/10">
          <span className="font-bold text-white">Saksham<span className="text-meet-saffron">Meet</span></span>
          <span className="mx-3 text-gray-500">|</span>
          <span className="text-gray-300 font-mono text-sm">{id}</span>
        </div>
      </div>

      {/* Main Video Area */}
      <div className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'pr-80' : ''}`}>
        <JitsiMeeting
          domain="meet.jit.si"
          roomName={`SakshamMeet-${id}`}
          configOverwrite={{
            startWithAudioMuted: true,
            startWithVideoMuted: false,
            // Force tile view (Grid)
            tileView: { enabled: true },
            // Hide native toolbar and UI elements
            toolbarButtons: [],
            disableModeratorIndicator: true,
            prejoinPageEnabled: false,
            // Performance optimizations for faster mobile/laptop response
            disableAudioLevels: true, 
            resolution: 480,
            constraints: {
                video: {
                    height: { ideal: 480, max: 720, min: 240 }
                }
            }
          }}
          interfaceConfigOverwrite={{
            DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
            SHOW_JITSI_WATERMARK: false,
            SHOW_BRAND_WATERMARK: false,
            SHOW_POWERED_BY: false,
            DEFAULT_BACKGROUND: '#0A192F',
            TOOLBAR_ALWAYS_VISIBLE: false,
            // Hide all native buttons just in case
            TOOLBAR_BUTTONS: [],
          }}
          userInfo={{
            displayName: currentUser?.displayName || 'Devotee',
            email: currentUser?.email || '',
          }}
          onApiReady={handleApiReady}
          getIFrameRef={(iframeRef) => {
            iframeRef.style.height = '100%';
            iframeRef.style.width = '100%';
            iframeRef.style.border = 'none';
          }}
          onReadyToClose={handleLeave}
        />
      </div>

      {/* Custom Control Bar */}
      <ControlBar
        isAudioMuted={isAudioMuted}
        isVideoMuted={isVideoMuted}
        isScreenSharing={isScreenSharing}
        onToggleAudio={toggleAudio}
        onToggleVideo={toggleVideo}
        onToggleScreenShare={toggleScreenShare}
        onToggleSidebar={handleToggleSidebar}
        onLeave={handleLeave}
        isHost={isHost}
        onExportCSV={handleExportCSV}
        onShare={handleShare}
      />

      {/* Custom Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        participants={participants}
        chatMessages={chatMessages}
        onSendMessage={handleSendMessage}
        isHost={isHost}
        onMuteParticipant={handleMuteParticipant}
        onAssignRole={handleAssignRole}
        currentUserId="local"
      />
    </div>
  );
}
