import React, { useState } from 'react';

interface AuthProps {
  onSignIn: (username: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onSignIn }) => {
  const [username, setUsername] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onSignIn(username.trim());
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md p-8 space-y-6 bg-black/50 border-2 border-pink-500/50 rounded-2xl shadow-2xl shadow-pink-500/20">
            <header className="text-center">
                <h1 className="text-5xl font-title text-white tracking-wider text-glow-pink">
                    sport.bingo
                </h1>
                <p className="mt-2 text-slate-300 text-lg">Enter your name to join the action</p>
            </header>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="username" className="text-sm font-bold text-pink-300 block mb-2 font-title">
                        Username
                    </label>
                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="e.g. ViceCityViper"
                        className="w-full px-4 py-3 text-white bg-slate-800/70 border-2 border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                        required
                        autoComplete="username"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full px-8 py-3 bg-pink-600 text-white font-title text-xl tracking-wider rounded-lg hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-colors duration-300"
                >
                    Enter The Grid
                </button>
            </form>
             <footer className="text-slate-500 text-sm text-center pt-4">
                Powered by Google Gemini
            </footer>
        </div>
    </div>
  );
};

export default Auth;
