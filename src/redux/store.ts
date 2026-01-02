import { configureStore } from '@reduxjs/toolkit'
import {
  FLUSH,
  PAUSE,
  PERSIST,
//   persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE
} from 'redux-persist'
// import storage from 'redux-persist/lib/storage'
// import authReducer from './features/auth/auth.slice'
import { baseAPI } from './baseApi/baseApi'
// import authReducer from './featuresAPI/auth/auth.slice'
// import { baseAPI } from './baseAPI/baseApi'

// const persistConfig = {
//   key: 'auth',
//   storage
// }

// const persistedReducer = persistReducer(persistConfig, authReducer)
// const persistedReducer = persistReducer(persistConfig)

export const store = configureStore({
  reducer: {
    [baseAPI.reducerPath]: baseAPI.reducer,
    // auth: persistedReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
      }
    }).concat(baseAPI.middleware)
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const persistor = persistStore(store);