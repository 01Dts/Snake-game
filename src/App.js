import React, { useReducer, useEffect } from 'react';
import Board from './components/Board';
import 'bootstrap/dist/css/bootstrap.min.css';

const initialState = {
  snake: [{ x: 10, y: 10 }],
  food: { x: 5, y: 5 },
  direction: { x: 0, y: 0 },
  speed: 200,
  score: 0,
  gameOver: false,
};

const gameReducer = (state, action) => {
  switch (action.type) {
    case 'MOVE_SNAKE':
      if (state.direction.x === 0 && state.direction.y === 0) {
        return state;
      }

      const newSnake = [...state.snake];
      const head = newSnake[newSnake.length - 1];
      const newHead = { x: head.x + state.direction.x, y: head.y + state.direction.y };

      if (newHead.x < 0 || newHead.x >= 20 || newHead.y < 0 || newHead.y >= 20) {
        return { ...state, gameOver: true };
      }

      if (newSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        return { ...state, gameOver: true };
      }

      if (newHead.x === state.food.x && newHead.y === state.food.y) {
        newSnake.push(newHead);
        return {
          ...state,
          snake: newSnake,
          food: { x: Math.floor(Math.random() * 20), y: Math.floor(Math.random() * 20) },
          score: state.score + 1,
          speed: Math.max(state.speed - 10, 50),
        };
      } else {
        newSnake.push(newHead);
        newSnake.shift();
        return { ...state, snake: newSnake };
      }

    case 'SET_DIRECTION':
      return { ...state, direction: action.payload };

    case 'RESET_GAME':
      return initialState;

    default:
      return state;
  }
};

const App = () => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  useEffect(() => {
    const handleKeyPress = (e) => {
      switch (e.key) {
        case 'ArrowUp':
          dispatch({ type: 'SET_DIRECTION', payload: { x: 0, y: -1 } });
          break;
        case 'ArrowDown':
          dispatch({ type: 'SET_DIRECTION', payload: { x: 0, y: 1 } });
          break;
        case 'ArrowLeft':
          dispatch({ type: 'SET_DIRECTION', payload: { x: -1, y: 0 } });
          break;
        case 'ArrowRight':
          dispatch({ type: 'SET_DIRECTION', payload: { x: 1, y: 0 } });
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  useEffect(() => {
    if (!state.gameOver) {
      const moveSnake = () => {
        dispatch({ type: 'MOVE_SNAKE' });
      };

      const interval = setInterval(moveSnake, state.speed);
      return () => clearInterval(interval);
    }
  }, [state.direction, state.speed, state.gameOver]);

  const handleStartGame = () => {
    dispatch({ type: 'RESET_GAME' });
    const event = new KeyboardEvent('keydown', { key: 'ArrowRight' });
    document.dispatchEvent(event);
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100">
      <h1 className="mb-4">Drunken Snake Game</h1>
      <Board snake={state.snake} food={state.food} />
      <div className="text-center mt-4">
        {state.gameOver ? (
          <>
            <h2 className="text-danger">Game Over</h2>
            <p>Your score: {state.score}</p>
            <button className="btn btn-primary" onClick={handleStartGame}>
              Play Again
            </button>
          </>
        ) : (
          <>
            <p>Score: {state.score}</p>
            {state.snake.length === 1 && (
              <button className="btn btn-success" onClick={handleStartGame}>
                Start Game
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default App;
