import React from 'react';

const Board = ({ snake, food }) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateRows: `repeat(20, 20px)`,
        gridTemplateColumns: `repeat(20, 20px)`,
        gap: '1px',
        backgroundColor: '#333',
        padding: '10px',
        borderRadius: '10px',
        border: '2px solid #fff',
      }}
    >
      {[...Array(20)].map((_, rowIndex) =>
        [...Array(20)].map((_, colIndex) => {
          const isSnake = snake.some(segment => segment.x === colIndex && segment.y === rowIndex);
          const isFood = food.x === colIndex && food.y === rowIndex;
          return (
            <div
              key={`${rowIndex}-${colIndex}`}
              style={{
                width: '20px',
                height: '20px',
                backgroundColor: isSnake ? 'green' : isFood ? 'red' : '#eee',
              }}
            />
          );
        })
      )}
    </div>
  );
};

export default Board;
