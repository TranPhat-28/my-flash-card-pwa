import { configureStore } from "@reduxjs/toolkit";
import {
    getLocalStorageItem,
    setLocalStorageItem,
} from "../storage/localStorage";
import { isAppTheme, themeStorageKey } from "../theme";
import appThemeReducer from "./slices/appThemeSlice";
import collectionReducer from "./slices/collectionSlice";

const savedTheme = getLocalStorageItem(themeStorageKey);
// Preload only a valid theme; other slices use their own initial state.
const persistedState = isAppTheme(savedTheme)
    ? { appTheme: savedTheme }
    : undefined;

export const store = configureStore({
    reducer: {
        appTheme: appThemeReducer,
        collections: collectionReducer,
    },
    preloadedState: persistedState,
});

// Persist theme changes without rewriting storage for unrelated actions.
let previousTheme = store.getState().appTheme;

store.subscribe(() => {
    const theme = store.getState().appTheme;

    if (theme !== previousTheme) {
        setLocalStorageItem(themeStorageKey, theme);
        previousTheme = theme;
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
