import { configureStore } from '@reduxjs/toolkit';
import fifteenReducer from './fifteenSlice';

export const store = configureStore({
  reducer: {
    fifteen: fifteenReducer,
  },
});