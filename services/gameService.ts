import {
  GRAVITY,
  JUMP_STRENGTH,
  MOVE_SPEED,
  GAME_HEIGHT,
  MARIO_WIDTH,
  MARIO_HEIGHT,
  MARIO_SCREEN_X,
  MARIO_START_Y,
  GAME_WIDTH,
  PIPE_WIDTH,
  PIPE_GAP_HEIGHT,
  MIN_PIPE_GAP_Y,
  MAX_PIPE_GAP_Y,
  PIPE_SPACING,
  INITIAL_MARIO_STATE
} from '../constants';
import { MarioState, PipeProps, Rect, KeysPressed } from '../types';

/**
 * Checks for AABB (Axis-Aligned Bounding Box) collision between two rectangles.
 */
export function isColliding(rect1: Rect, rect2: Rect): boolean {
  return (
    rect1.x < rect2.x + rect2.width &&
    rect1.x + rect1.width > rect2.x &&
    rect1.y < rect2.y + rect2.height &&
    rect1.y + rect1.height > rect2.y
  );
}

/**
 * Updates the game state including Mario's physics and world scrolling.
 */
export function updateGame(
  mario: MarioState,
  scrollX: number,
  deltaTime: number,
  keysPressed: KeysPressed,
  pipes: PipeProps[],
): { newMario: MarioState; newScrollX: number; gameOver: boolean } {
  let newMario: MarioState = { ...mario };
  let newScrollX: number = scrollX;
  let gameOver: boolean = false;

  // Apply gravity
  newMario.velocityY += GRAVITY * (deltaTime / 16); // Normalize deltaTime to ~60fps
  newMario.y += newMario.velocityY * (deltaTime / 16);
  newMario.isJumping = newMario.velocityY < 0; // Mario is "jumping" if moving upwards

  // Automatic horizontal movement (advances the world, not Mario's screen X)
  newScrollX += MOVE_SPEED * (deltaTime / 16);

  // Handle jumping (infinite flaps) with Space or ArrowUp
  if (keysPressed.Space || keysPressed.ArrowUp) {
    newMario.velocityY = JUMP_STRENGTH;
    newMario.isJumping = true;
  }

  // Check for collisions with pipes
  const marioRect: Rect = { x: newMario.x, y: newMario.y, width: newMario.width, height: newMario.height };

  for (const pipe of pipes) {
    // Calculate pipe's effective screen position
    const effectivePipeX = pipe.x - newScrollX;

    // Top pipe segment
    const topPipeRect: Rect = {
      x: effectivePipeX,
      y: 0,
      width: pipe.width,
      height: pipe.gapY, // Height goes from top of screen to gapY
    };
    // Bottom pipe segment
    const bottomPipeRect: Rect = {
      x: effectivePipeX,
      y: pipe.gapY + pipe.gapHeight,
      width: pipe.width,
      height: GAME_HEIGHT - (pipe.gapY + pipe.gapHeight), // Height from bottom of gap to bottom of screen
    };

    if (isColliding(marioRect, topPipeRect) || isColliding(marioRect, bottomPipeRect)) {
      gameOver = true;
      break;
    }
  }

  // Check for collisions with screen boundaries
  if (newMario.y <= 0 || newMario.y + newMario.height >= GAME_HEIGHT) {
    gameOver = true;
  }

  if (gameOver) {
    // Reset Mario to initial state
    newMario = { ...INITIAL_MARIO_STATE };
    newScrollX = 0; // Reset scroll as well
  }

  return { newMario, newScrollX, gameOver };
}

/**
 * Generates a batch of procedural pipes.
 */
export function generateProceduralPipes(
  currentLastPipeX: number,
): { newPipes: PipeProps[]; newLastPipeX: number } {
  const pipesToGenerate = Math.floor(Math.random() * 2) + 1; // Generate 1-2 pipes at a time
  const newPipes: PipeProps[] = [];
  let nextX = currentLastPipeX;

  for (let i = 0; i < pipesToGenerate; i++) {
    const gapPosition = Math.random() * (MAX_PIPE_GAP_Y - MIN_PIPE_GAP_Y) + MIN_PIPE_GAP_Y;

    nextX += PIPE_SPACING;

    newPipes.push({
      id: `pipe-${Date.now()}-${Math.random()}-${i}`,
      x: nextX,
      width: PIPE_WIDTH,
      gapY: gapPosition,
      gapHeight: PIPE_GAP_HEIGHT,
      passed: false, // New: Initialize passed status for scoring
    });
  }

  return { newPipes, newLastPipeX: nextX };
}