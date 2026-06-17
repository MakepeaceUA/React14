import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { tick, autoSolveStep } from './store/fifteenSlice';
import Board from './components/Board';
import Controls from './components/Controls';
import Stats from './components/Stats';

function App() {
  const dispatch = useDispatch();
  const { status, timer, timeLimit } = useSelector((state) => state.fifteen);

  useEffect(() => {
    let interval = null;
    if (status === 'playing') {
      interval = setInterval(() => {
        dispatch(tick());
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [status, dispatch]);

  useEffect(() => {
    let interval = null;
    if (status === 'autosolving') {
      interval = setInterval(() => {
        dispatch(autoSolveStep());
      }, 200);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [status, dispatch]);

  return (
    <div className="app">
      <h1>Игра «Пятнашки»</h1>
      
      <Controls />

      <div className="status-display">
        {status === 'playing' && (
          <span>
            Время: {timer} сек {timeLimit && ` / Лимит: ${timeLimit} сек`}
          </span>
        )}
        {status === 'won' && (
          <span className="win-msg">Вы успешно завершили игру! Время: {timer} сек</span>
        )}
        {status === 'lost' && (
          <span className="lost-msg">Время вышло! Вы проиграли.</span>
        )}
        {status === 'autosolving' && (
          <span className="auto-msg">Компьютер решает головоломку...</span>
        )}
      </div>

      <Board />

      <Stats />
    </div>
  );
}

export default App;