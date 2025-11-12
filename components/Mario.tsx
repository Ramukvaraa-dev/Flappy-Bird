import React from 'react';
import { MARIO_WIDTH, MARIO_HEIGHT } from '../constants';
import { MarioState } from '../types';

interface MarioProps {
  mario: MarioState;
}

const Mario: React.FC<MarioProps> = ({ mario }) => {
  const { x, y } = mario;

  return (
    <div
      className="absolute"
      style={{
        left: x,
        top: y,
        width: MARIO_WIDTH,
        height: MARIO_HEIGHT,
        backgroundImage: 'url("https://static.wikia.nocookie.net/blooket/images/d/dc/Phantom_King.gif/revision/latest?cb=20230130232041")',
        backgroundSize: 'contain',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        zIndex: 10, // Ensure Mario is above pipes
      }}
    />
  );
};

export { Mario };