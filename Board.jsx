import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { moveTile } from '../store/fifteenSlice';

function Board() {
  const dispatch = useDispatch();
  const { board, status } = useSelector((state) => state.fifteen);

  const handleTileClick = (index) => {
    if (status === 'playing') {
      dispatch(moveTile(index));
    }
  };

  return (
    <div className="board">
      {board.map((value, index) => (
        <div
          key={index}
          onClick={() => handleTileClick(index)}
          className={`tile ${value === 0 ? 'empty' : ''}`}
        >
          {value !== 0 ? value : ''}
        </div>
      ))}
    </div>
  );
}

export default Board;