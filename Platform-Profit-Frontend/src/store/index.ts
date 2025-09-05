/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import storage from 'redux-persist/lib/storage';
import { configureStore } from "@reduxjs/toolkit"
import { persistStore, persistReducer } from "redux-persist";
import authSlice from "./authSlice";

const createPersistedReducer = (key: string, reducer: any) => {
    const persistConfig = {
        key,
        storage,
    };

    return persistReducer(persistConfig, reducer);
};

const persistedAuthReducer = createPersistedReducer("auth", authSlice);

const store = configureStore({
    reducer: {
        auth: persistedAuthReducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: {
            ignoredActions: ['persist/PERSIST']
        }
    })
});

const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>

export { persistor }

export default store;