import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { startGame, resetGame, startAutoSolve, setTimeLimit } from '../store/fifteenSlice';

function Controls() {
  const dispatch = useDispatch();
  const { status, timeLimit } = useSelector((state) => state.fifteen);

  const handleStart = () => {
    dispatch(startGame());
  };

  const handleLimitChange = (e) => {
    const val = e.target.value === 'none' ? null : Number(e.target.value);
    dispatch(setTimeLimit(val));
  };

  return (
    <div className="controls">
      <div className="control-group">
        <label htmlFor="limit">Соревновательный режим:</label>
        <select
          id="limit"
          disabled={status === 'playing' || status === 'autosolving'}
          value={timeLimit === null ? 'none' : timeLimit}
          onChange={handleLimitChange}
        >
          <option value="none">Без лимита времени</option>
          <option value="30">Лимит: 30 сек</option>
          <option value="60">Лимит: 60 сек</option>
          <option value="120">Лимит: 120 сек</option>
        </select>
      </div>

      <div className="button-group">
        {status === 'idle' || status === 'won' || status === 'lost' ? (
          <button onClick={handleStart} className="btn btn-start">
            Начать игру
          </button>
        ) : (
          <button onClick={() => dispatch(resetGame())} className="btn btn-reset">
            Сбросить
          </button>
        )}

        <button
          onClick={() => dispatch(startAutoSolve())}
          disabled={status !== 'playing'}
          className="btn btn-auto"
        >
          Авто-сборка
        </button>
      </div>
    </div>
  );
}

export default Controls;