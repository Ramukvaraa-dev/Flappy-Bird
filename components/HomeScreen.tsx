import React from 'react';
import { GAME_WIDTH, GAME_HEIGHT } from '../constants';

interface HomeScreenProps {
  onStartGame: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onStartGame }) => {
  return (
    <div
      className="relative flex flex-col items-center justify-center border-4 border-gray-800 bg-gray-700 bg-opacity-70 shadow-xl rounded-lg text-white p-8"
      style={{
        width: GAME_WIDTH,
        height: GAME_HEIGHT,
      }}
    >
      <h2 className="text-5xl font-extrabold mb-4 text-yellow-300 drop-shadow-lg">Welcome!</h2>
      <p className="text-xl mb-8">Navigate the Phantom King through the pipes.</p>
      <button
        onClick={onStartGame}
        className="px-8 py-4 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white text-2xl font-bold rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-200 ease-in-out"
      >
        Start Game
      </button>
      <p className="mt-8 text-lg opacity-90">Press SPACE or UP arrow to jump.</p>
    </div>
  );
};

export { HomeScreen };