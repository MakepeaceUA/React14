import { createSlice } from '@reduxjs/toolkit';

// Выигрышное (начальное) состояние доски. 0 обозначает пустую ячейку.
const SOLVED_BOARD = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0];

const initialState = {
  board: [...SOLVED_BOARD],
  history: [],         
  status: 'idle',       
  timer: 0,          
  timeLimit: null,      
  stats: {
    gamesPlayed: 0,    
    shortest: null,    
    longest: null,     
    totalTime: 0,      
  }
};

const isAdjacent = (idx1, idx2) => {
  const r1 = Math.floor(idx1 / 4);
  const c1 = idx1 % 4;
  const r2 = Math.floor(idx2 / 4);
  const c2 = idx2 % 4;
  return Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;
};

const getValidMoves = (emptyIdx) => {
  const r = Math.floor(emptyIdx / 4);
  const c = emptyIdx % 4;
  const moves = [];
  if (r > 0) moves.push(emptyIdx - 4); 
  if (r < 3) moves.push(emptyIdx + 4); 
  if (c > 0) moves.push(emptyIdx - 1);
  if (c < 3) moves.push(emptyIdx + 1); 
  return moves;
};

export const fifteenSlice = createSlice({
  name: 'fifteen',
  initialState,
  reducers: {
    setTimeLimit: (state, action) => {
      state.timeLimit = action.payload;
    },
    
    startGame: (state) => {
      let currentBoard = [...SOLVED_BOARD];
      const historyStack = [];
      let emptyIdx = 15;
      let lastMoveIdx = -1;

      for (let i = 0; i < 40; i++) {
        const validMoves = getValidMoves(emptyIdx).filter(idx => idx !== lastMoveIdx);
        const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];

        historyStack.push([...currentBoard]);

        currentBoard[emptyIdx] = currentBoard[randomMove];
        currentBoard[randomMove] = 0;

        lastMoveIdx = emptyIdx;
        emptyIdx = randomMove;
      }

      state.board = currentBoard;
      state.history = historyStack;
      state.timer = 0;
      state.status = 'playing';
    },

    moveTile: (state, action) => {
      if (state.status !== 'playing') return;

      const tileIdx = action.payload;
      const emptyIdx = state.board.indexOf(0);

      if (isAdjacent(tileIdx, emptyIdx)) {
        state.history.push([...state.board]);

        state.board[emptyIdx] = state.board[tileIdx];
        state.board[tileIdx] = 0;

        if (JSON.stringify(state.board) === JSON.stringify(SOLVED_BOARD)) {
          state.status = 'won';
          
          const time = state.timer;
          state.stats.gamesPlayed += 1;
          state.stats.totalTime += time;
          
          if (state.stats.shortest === null || time < state.stats.shortest) {
            state.stats.shortest = time;
          }
          if (state.stats.longest === null || time > state.stats.longest) {
            state.stats.longest = time;
          }
        }
      }
    },

    tick: (state) => {
      if (state.status !== 'playing') return;
      state.timer += 1;

      if (state.timeLimit && state.timer >= state.timeLimit) {
        state.status = 'lost';
      }
    },

    startAutoSolve: (state) => {
      if (state.status === 'playing' && state.history.length > 0) {
        state.status = 'autosolving';
      }
    },

    autoSolveStep: (state) => {
      if (state.status !== 'autosolving') return;

      if (state.history.length > 0) {
        state.board = state.history.pop();
      }

      if (JSON.stringify(state.board) === JSON.stringify(SOLVED_BOARD)) {
        state.status = 'idle'; 
        state.history = [];
      }
    },

    // Сброс игры
    resetGame: (state) => {
      state.board = [...SOLVED_BOARD];
      state.history = [];
      state.status = 'idle';
      state.timer = 0;
    }
  }
});

export const { 
  startGame, 
  moveTile, 
  tick, 
  startAutoSolve, 
  autoSolveStep, 
  resetGame, 
  setTimeLimit 
} = fifteenSlice.actions;

export default fifteenSlice.reducer;