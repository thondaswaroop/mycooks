import {configureStore} from '@reduxjs/toolkit';
import userInfoReducer from '../redux/slice/AuthSlice';
import cartReducer from '../redux/slice/cartSlice';

export const store = configureStore({
  reducer: {
    userInfo: userInfoReducer,
    cart: cartReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
