import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { armenian, InitStateNames } from '../../config/constants';
import { LanguageTypes, ThemeState } from '../../types';

interface SettingsState {
  fontSize: number;
  isEngSearchVisible: boolean;
  isAllowToUseArrows: boolean;
  isMobile: boolean;
  language: LanguageTypes;
  themeState: ThemeState;
}

const initialState: SettingsState = {
  fontSize: 1,
  isEngSearchVisible: false,
  isAllowToUseArrows: false,
  isMobile: navigator.maxTouchPoints > 0,
  language: armenian,
  themeState: 'system'
};

export const settingsSlice = createSlice({
  name: InitStateNames.settings,
  initialState,
  reducers: {
    changeFontSize: (state, action: PayloadAction<number>) => {
      state.fontSize = Number(action.payload.toFixed(1));
    },
    setIsEngSearchVisible: (state, action: PayloadAction<boolean>) => {
      state.isEngSearchVisible = action.payload;
    },
    setIsAllowToUseArrows: (state, action: PayloadAction<boolean>) => {
      state.isAllowToUseArrows = action.payload;
    },
    setThemeState: (state, action: PayloadAction<ThemeState>) => {
      state.themeState = action.payload;
    }
  }
});

export const { changeFontSize, setIsEngSearchVisible, setIsAllowToUseArrows, setThemeState } =
  settingsSlice.actions;

export default settingsSlice.reducer;
