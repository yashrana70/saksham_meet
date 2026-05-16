import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Video } from 'lucide-react';

export default function Login() {
  const { signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleGoogleSignIn() {
    try {
      setError('');
      setIsLoading(true);
      await signInWithGoogle();
      navigate('/');
    } catch (err) {
      setError('Failed to sign in. Please check your Firebase config.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-meet-blue-dark">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-meet-saffron/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-meet-blue-light/40 rounded-full blur-[100px]"></div>

      <div className="glass-panel p-10 rounded-3xl w-full max-w-md z-10 text-center transform transition-all duration-500 hover:scale-[1.02]">
        <div className="flex justify-center mb-6">
          <div className="bg-meet-saffron/20 p-4 rounded-full">
            <Video className="w-12 h-12 text-meet-saffron" />
          </div>
        </div>
        
        <h1 className="text-4xl font-bold mb-2 text-white tracking-tight">
          Saksham<span className="text-meet-saffron">Meet</span>
        </h1>
        <p className="text-gray-300 mb-10 text-lg">
          Where Bhakti Meets Technology
        </p>

        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        <button
          onClick={handleGoogleSignIn}
          disabled={isLoading}
          className="w-full bg-white text-meet-blue-dark font-semibold py-4 px-6 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-100 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <img 
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
            alt="Google logo" 
            className="w-6 h-6"
          />
          {isLoading ? 'Signing In...' : 'Sign in with Google'}
        </button>
      </div>
    </div>
  );
}
