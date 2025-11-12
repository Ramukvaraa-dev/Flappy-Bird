
import React from 'react';
import { PipeProps } from '../types';
import { GAME_HEIGHT } from '../constants';

const Pipe: React.FC<PipeProps> = ({ x, width, gapY, gapHeight, id }) => {
  const topPipeHeight = gapY;
  const bottomPipeY = gapY + gapHeight;
  const bottomPipeHeight = GAME_HEIGHT - bottomPipeY;

  return (
    <div title={`Pipe: ${id}`}>
      {/* Top Pipe Segment */}
      <div
        className="absolute bg-green-600 border-2 border-green-800 shadow-md"
        style={{
          left: x,
          top: 0,
          width: width,
          height: topPipeHeight,
          zIndex: 5,
        }}
      />
      {/* Bottom Pipe Segment */}
      <div
        className="absolute bg-green-600 border-2 border-green-800 shadow-md"
        style={{
          left: x,
          top: bottomPipeY,
          width: width,
          height: bottomPipeHeight,
          zIndex: 5,
        }}
      />
    </div>
  );
};

export { Pipe };