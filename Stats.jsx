import React from 'react';
import { useSelector } from 'react-redux';

function Stats() {
  const { stats } = useSelector((state) => state.fifteen);
  const { gamesPlayed, totalTime, shortest, longest } = stats;

  const average = gamesPlayed > 0 ? (totalTime / gamesPlayed).toFixed(1) : 0;

  return (
    <div className="stats-container">
      <h3>Статистика побед:</h3>
      <p>Победных партий: {gamesPlayed}</p>
      <p>Быстрейшая партия: {shortest !== null ? `${shortest} сек` : '-'}</p>
      <p>Самая долгая партия: {longest !== null ? `${longest} сек` : '-'}</p>
      <p>Среднее время партии: {average} сек</p>
    </div>
  );
}

export default Stats;