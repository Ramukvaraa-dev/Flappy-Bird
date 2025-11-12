export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface MarioState extends Rect {
  velocityY: number;
  isOnGround: boolean; // Retained for initial state, but less relevant during gameplay
  isJumping: boolean; // Indicates upward motion
  isMoving: boolean;
  direction: 'left' | 'right';
}

export interface PipeProps {
  id: string;
  x: number;
  width: number;
  gapY: number; // Y position of the top of the gap
  gapHeight: number;
  passed?: boolean; // New: Flag to indicate if Mario has passed this pipe for scoring
}

export type KeysPressed = {
  Space: boolean;
  ArrowUp?: boolean; // Added for up arrow key
};