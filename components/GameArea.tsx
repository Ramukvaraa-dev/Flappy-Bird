import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Mario } from './Mario';
import { Pipe } from './Pipe';
import {
  GAME_HEIGHT,
  INITIAL_MARIO_STATE,
  GAME_WIDTH,
  PIPE_GENERATION_BUFFER,
  PIPE_CLEANUP_THRESHOLD,
  MARIO_SCREEN_X,
  PIPE_WIDTH,
} from '../constants';
import { updateGame, generateProceduralPipes } from '../services/gameService';
import { MarioState, KeysPressed, PipeProps } from '../types';

const GameArea: React.FC = () => {
  const [mario, setMario] = useState<MarioState>(INITIAL_MARIO_STATE);
  const [scrollX, setScrollX] = useState<number>(0);
  const [pipes, setPipes] = useState<PipeProps[]>([]);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(0); // New: High Score state

  // Refs for current state to avoid stale closures in gameLoop
  const marioRef = useRef(mario);
  const scrollXRef = useRef(scrollX);
  const pipesRef = useRef(pipes);
  const scoreRef = useRef(score);
  const highScoreRef = useRef(highScore); // New: High Score ref
  // Tracks the world X of the rightmost pipe edge for generation
  const lastGeneratedPipeXRef = useRef<number>(GAME_WIDTH);

  // Update refs whenever state changes
  useEffect(() => { marioRef.current = mario; }, [mario]);
  useEffect(() => { scrollXRef.current = scrollX; }, [scrollX]);
  useEffect(() => { pipesRef.current = pipes; }, [pipes]);
  useEffect(() => { scoreRef.current = score; }, [score]);
  useEffect(() => { highScoreRef.current = highScore; }, [highScore]); // New: Update high score ref

  // Load high score from localStorage on initial mount
  useEffect(() => {
    const storedHighScore = localStorage.getItem('phantomKingHighScore');
    if (storedHighScore !== null) {
      setHighScore(parseInt(storedHighScore, 10));
    }
  }, []); // Run only once on mount

  const keysPressed = useRef<KeysPressed>({
    Space: false,
    ArrowUp: false, // Initialize ArrowUp for jump input
  });
  const animationFrameId = useRef<number | null>(null);
  const lastFrameTime = useRef<number>(0);

  // Game loop function
  const gameLoop = useCallback((currentTime: DOMHighResTimeStamp) => {
    if (!lastFrameTime.current) {
      lastFrameTime.current = currentTime;
    }
    const deltaTime = currentTime - lastFrameTime.current;
    lastFrameTime.current = currentTime;

    // Get current state from refs
    const currentMario = marioRef.current;
    const currentScrollX = scrollXRef.current;
    const currentPipes = pipesRef.current;
    let currentScore = scoreRef.current;
    let currentHighScore = highScoreRef.current; // New: Get current high score
    let currentLastGeneratedPipeX = lastGeneratedPipeXRef.current;

    // Update game state
    const { newMario, newScrollX, gameOver } = updateGame(
      currentMario,
      currentScrollX,
      deltaTime,
      keysPressed.current,
      currentPipes,
    );

    let nextPipes = [...currentPipes]; // Create a mutable copy for score updates

    if (gameOver) {
      // Check if current score is a new high score
      if (currentScore > currentHighScore) {
        setHighScore(currentScore);
        localStorage.setItem('phantomKingHighScore', currentScore.toString());
      }
      // If game over, reset state
      setMario(INITIAL_MARIO_STATE);
      setScrollX(0);
      setPipes([]); // Clear all pipes on game over
      lastGeneratedPipeXRef.current = GAME_WIDTH; // Reset generation start
      setScore(0); // Reset score on game over
    } else {
      // New: Check for scoring
      nextPipes = nextPipes.map(pipe => {
        // If Mario has passed the right edge of a pipe and hasn't scored for it yet
        if (!pipe.passed && (pipe.x + pipe.width - newScrollX) < MARIO_SCREEN_X) {
          currentScore++;
          return { ...pipe, passed: true }; // Mark as passed
        }
        return pipe;
      });
      setScore(currentScore); // New: Update score state

      // Generate new pipes if needed
      // Generate when the rightmost edge of generated pipes is within the view + a buffer
      if (currentLastGeneratedPipeX < newScrollX + GAME_WIDTH + PIPE_GENERATION_BUFFER) {
          const { newPipes: proceduralPipes, newLastPipeX: generatedRightmostX } = generateProceduralPipes(
              currentLastGeneratedPipeX,
          );

          if (proceduralPipes.length > 0) {
              nextPipes = [...nextPipes, ...proceduralPipes];
              currentLastGeneratedPipeX = generatedRightmostX;
              lastGeneratedPipeXRef.current = currentLastGeneratedPipeX; // Update ref directly
          }
      }

      // Cleanup off-screen pipes
      nextPipes = nextPipes.filter(p => (p.x + p.width - newScrollX) > PIPE_CLEANUP_THRESHOLD);

      // Update states
      setMario(newMario);
      setScrollX(newScrollX);
      setPipes(nextPipes);
    }


    // Clear Space and ArrowUp keys after processing in gameLoop to allow for a new jump press to be registered
    // This is crucial for infinite jump to work correctly, as the game loop reads keysPressed.current
    // and `updateGame` triggers a jump. We only want to trigger a jump once per key press.
    keysPressed.current.Space = false;
    keysPressed.current.ArrowUp = false; // Clear ArrowUp too

    animationFrameId.current = requestAnimationFrame(gameLoop);
  }, []); // Empty dependency array as `gameLoop` now uses refs for state access

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ') { // Space bar
        keysPressed.current.Space = true;
        e.preventDefault(); // Prevent scrolling with space bar
      } else if (e.key === 'ArrowUp') { // Up arrow key
        keysPressed.current.ArrowUp = true;
        e.preventDefault(); // Prevent default browser scroll
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        keysPressed.current.Space = false;
      } else if (e.key === 'ArrowUp') {
        keysPressed.current.ArrowUp = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // Start the game loop
    animationFrameId.current = requestAnimationFrame(gameLoop);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [gameLoop]); // `gameLoop` is stable due to useCallback with empty dependency array

  return (
    <div
      className="relative overflow-hidden border-4 border-gray-800 bg-sky-400 shadow-xl rounded-lg"
      style={{
        width: GAME_WIDTH,
        height: GAME_HEIGHT,
      }}
    >
      <div className="absolute top-4 left-4 text-white text-3xl font-bold z-20">
        Score: {score}
      </div>
      <div className="absolute top-4 right-4 text-white text-3xl font-bold z-20">
        High Score: {highScore}
      </div>
      <Mario mario={mario} />
      {pipes.map((pipe) => (
        <Pipe
          key={pipe.id}
          id={pipe.id}
          x={pipe.x - scrollX} // Adjust pipe X based on scroll
          width={pipe.width}
          gapY={pipe.gapY}
          gapHeight={pipe.gapHeight}
        />
      ))}
    </div>
  );
};

export { GameArea };