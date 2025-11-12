import { MarioState, PipeProps } from './types';

export const GAME_WIDTH = 800; // Define GAME_WIDTH here for a consistent source
export const GAME_HEIGHT = 450;
export const MARIO_WIDTH = 30; // Increased size to better fit image
export const MARIO_HEIGHT = 30; // Increased size to better fit image

export const GRAVITY = 0.4; // Increased gravity for Flappy Bird feel
export const JUMP_STRENGTH = -6; // Flap strength, reduced further for less height
export const MOVE_SPEED = 6; // Decreased speed

// Mario's fixed X position on screen
export const MARIO_SCREEN_X = GAME_WIDTH / 4;
export const MARIO_START_Y = GAME_HEIGHT / 2 - MARIO_HEIGHT / 2; // Start in the middle

export const INITIAL_MARIO_STATE: MarioState = {
  x: MARIO_SCREEN_X,
  y: MARIO_START_Y,
  width: MARIO_WIDTH,
  height: MARIO_HEIGHT,
  velocityY: 0,
  isOnGround: false, // Mario starts airborne
  isJumping: false,
  isMoving: true, // Mario is always moving in an auto-runner
  direction: 'right', // Mario always faces right in an auto-runner
};

// Constants for procedural pipe generation
export const PIPE_WIDTH = 70;
export const PIPE_GAP_HEIGHT = 120; // Height of the gap Mario flies through
export const MIN_PIPE_GAP_Y = 50; // Minimum Y for the top of the gap
export const MAX_PIPE_GAP_Y = GAME_HEIGHT - PIPE_GAP_HEIGHT - 50; // Maximum Y for the top of the gap
export const PIPE_SPACING = 450; // Horizontal distance between pipes, increased for wider gaps
export const PIPE_GENERATION_BUFFER = GAME_WIDTH / 2; // How far ahead to generate pipes
export const PIPE_CLEANUP_THRESHOLD = -PIPE_WIDTH; // Remove pipes when their right edge is off-screen