import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Video, Keyboard, LogOut, Loader2, PlayCircle, ShieldCheck } from 'lucide-react';

export default function Home() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [joinId, setJoinId] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const generateRoomId = () => {
    return Math.random().toString(36).substring(2, 8) + '-' + Math.random().toString(36).substring(2, 8);
  };

  const handleCreateMeeting = async () => {
    try {
      setIsCreating(true);
      const roomId = generateRoomId();
      navigate(`/room/${roomId}`, { state: { isHost: true } });
    } catch (error) {
      console.error("Error creating meeting", error);
      alert("Failed to create meeting.");
    } finally {
      setIsCreating(false);
    }
  };

  const handleJoinMeeting = (e) => {
    e.preventDefault();
    if (joinId.trim()) {
      navigate(`/room/${joinId.trim()}`);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  return (
    <div className="min-h-screen bg-meet-blue-dark relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-meet-blue-light/50 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-meet-saffron/10 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

      {/* Navbar */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6 glass-panel-dark border-b-0">
        <div className="flex items-center gap-3 animate-fade-in">
          <div className="bg-gradient-to-tr from-meet-saffron-dark to-meet-saffron p-2.5 rounded-xl shadow-lg shadow-meet-saffron/20">
            <Video className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight">Saksham<span className="text-meet-saffron">Meet</span></span>
        </div>
        
        <div className="flex items-center gap-6 animate-fade-in">
          <div className="flex items-center gap-3">
            <img 
              src={currentUser?.photoURL || 'https://via.placeholder.com/40'} 
              alt="Profile" 
              className="w-10 h-10 rounded-full border-2 border-meet-saffron/50 shadow-md"
            />
            <span className="hidden md:block font-medium text-gray-200">{currentUser?.displayName}</span>
          </div>
          <button 
            onClick={handleLogout}
            className="text-gray-400 hover:text-red-400 transition-colors p-2 hover:bg-white/5 rounded-lg"
            title="Log out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column */}
        <div className="space-y-10 animate-slide-in">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel-dark text-sm text-meet-saffron font-medium">
              <ShieldCheck className="w-4 h-4" />
              Secure & Premium Video Calls
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
              Connect deeply with <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-meet-saffron to-yellow-300">
                your community.
              </span>
            </h1>
            <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
              Experience fast, reliable, and secure video meetings designed specifically for devotees. No time limits, crystal clear audio, and built-in host controls.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-5 pt-4">
            <button
              onClick={handleCreateMeeting}
              disabled={isCreating}
              className="bg-gradient-to-r from-meet-saffron-dark to-meet-saffron hover:from-meet-saffron hover:to-meet-saffron-light text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 transition-all duration-300 shadow-xl shadow-meet-saffron/20 hover:shadow-meet-saffron/40 disabled:opacity-70 hover:-translate-y-1"
            >
              {isCreating ? <Loader2 className="w-5 h-5 animate-spin" /> : <PlayCircle className="w-5 h-5" />}
              Start New Meeting
            </button>
            
            <form onSubmit={handleJoinMeeting} className="flex flex-1 gap-2">
              <div className="relative flex-1">
                <Keyboard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter meeting code"
                  value={joinId}
                  onChange={(e) => setJoinId(e.target.value)}
                  className="w-full bg-meet-blue-light/50 backdrop-blur-md border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-meet-saffron/50 focus:bg-meet-blue-light/80 transition-all text-white placeholder-gray-500 shadow-inner"
                />
              </div>
              <button
                type="submit"
                disabled={!joinId.trim()}
                className="px-8 py-4 font-semibold text-white bg-white/10 hover:bg-white/20 rounded-xl transition-all disabled:opacity-50 disabled:hover:bg-white/10 backdrop-blur-md border border-white/5"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Right Column (Visual) */}
        <div className="relative animate-fade-in hidden lg:block">
          <div className="glass-panel-dark p-2 rounded-3xl relative z-10 transform rotate-2 hover:rotate-0 transition-transform duration-500">
            <img 
              src="/krishna-bg.jpg.jpg" 
              alt="Radha Krishna" 
              className="rounded-2xl w-full h-[500px] object-cover opacity-90 shadow-2xl object-top"
            />
            {/* Floating UI Elements */}
            <div className="absolute -bottom-6 -left-6 glass-panel-dark rounded-2xl p-5 flex items-center gap-4 shadow-2xl border-white/10">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-meet-blue-dark bg-meet-saffron flex items-center justify-center text-white font-bold">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
                <div className="w-12 h-12 rounded-full border-2 border-meet-blue-dark bg-meet-blue-light flex items-center justify-center text-xs font-bold text-meet-saffron">+12</div>
              </div>
              <div>
                <p className="text-sm font-bold text-white">Live Satsang</p>
                <p className="text-xs text-meet-saffron">Happening now</p>
              </div>
            </div>
          </div>
        </div>
        
      </main>
    </div>
  );
}
