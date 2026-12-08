import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AppTheme } from "../../theme";

const initialState = "light" as AppTheme;

const appThemeSlice = createSlice({
    name: "appTheme",
    initialState,
    reducers: {
        setAppTheme: (_state, action: PayloadAction<AppTheme>) =>
            action.payload,
    },
});

export const { setAppTheme } = appThemeSlice.actions;
export default appThemeSlice.reducer;
