import React, { useState, useEffect } from 'react';
import { GameArea } from './components/GameArea';
import { HomeScreen } from './components/HomeScreen'; // Import HomeScreen

const App: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const handleStartGame = () => {
    setIsPlaying(true);
  };

  // Allow starting game with Space or Up arrow from home screen
  useEffect(() => {
    const handleInitialKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying && (e.key === ' ' || e.key === 'ArrowUp')) {
        handleStartGame();
        e.preventDefault(); // Prevent scrolling if space is pressed
      }
    };

    window.addEventListener('keydown', handleInitialKeyDown);
    return () => {
      window.removeEventListener('keydown', handleInitialKeyDown);
    };
  }, [isPlaying]); // Re-run effect if isPlaying changes

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-indigo-600 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white text-shadow-lg mb-8 tracking-wide">
        Flappy Bird - Phantom King
      </h1>
      {isPlaying ? (
        <GameArea />
      ) : (
        <HomeScreen onStartGame={handleStartGame} />
      )}
      <footer className="mt-8 text-white text-sm opacity-80">
        <p>&copy; 2024 Ramukvaraa-dev {isPlaying ? "Press SPACE / UP arrow to flap!" : "Press 'Start Game' or SPACE / UP arrow to begin!"}</p>
      </footer>
    </div>
  );
};

export default App;