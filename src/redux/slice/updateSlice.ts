import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { InitStateNames } from '../../config/constants';

interface UpdateState {
  isUpdateAvailable: boolean;
}

const initialState: UpdateState = {
  isUpdateAvailable: false
};

export const updateSlice = createSlice({
  name: InitStateNames.update,
  initialState,
  reducers: {
    setIsUpdateAvailable: (state, action: PayloadAction<boolean>) => {
      state.isUpdateAvailable = action.payload;
    }
  }
});

export const { setIsUpdateAvailable } = updateSlice.actions;

export default updateSlice.reducer;
