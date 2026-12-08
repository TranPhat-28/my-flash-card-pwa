import { configureStore } from "@reduxjs/toolkit";
import {
    getLocalStorageItem,
    setLocalStorageItem,
} from "../storage/localStorage";
import { isAppTheme, themeStorageKey } from "../theme";
import appThemeReducer from "./slices/appThemeSlice";
import collectionReducer from "./slices/collectionSlice";
import { readPersistedCollections } from "./types/collectionSlice/helpers";
import { collectionsStorageKey } from "./types/collectionSlice/types";

const savedTheme = getLocalStorageItem(themeStorageKey);
const persistedCollections = readPersistedCollections();
const persistedState = {
    appTheme: isAppTheme(savedTheme) ? savedTheme : "light",
    collections: persistedCollections ?? [],
};

export const store = configureStore({
    reducer: {
        appTheme: appThemeReducer,
        collections: collectionReducer,
    },
    preloadedState: persistedState,
});

// Persist theme changes without rewriting storage for unrelated actions.
let previousTheme = store.getState().appTheme;
let previousCollections = store.getState().collections;

store.subscribe(() => {
    const theme = store.getState().appTheme;
    const collections = store.getState().collections;

    if (theme !== previousTheme) {
        setLocalStorageItem(themeStorageKey, theme);
        previousTheme = theme;
    }

    if (collections !== previousCollections) {
        setLocalStorageItem(collectionsStorageKey, JSON.stringify(collections));
        previousCollections = collections;
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
