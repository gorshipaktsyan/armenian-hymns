import { ChangeEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { FormControlLabel, Radio, RadioGroup } from '@mui/material';

import { setThemeState } from '../../../redux/slice/settingsSlice';
import { RootState } from '../../../redux/store';
import { ThemeState } from '../../../types';

import SettingsStyledComponents from './styles';

const { StyledSetListItem, StyledSetTpg } = SettingsStyledComponents;

export default function ThemeModeSelector() {
  const { language, themeState } = useSelector((state: RootState) => state.settings);
  const dispatch = useDispatch();

  function handleChangeThemeState(e: ChangeEvent<HTMLInputElement>): void {
    dispatch(setThemeState(e.target.value as ThemeState));
  }

  return (
    <StyledSetListItem>
      <StyledSetTpg>{language.settings.theme}</StyledSetTpg>
      <RadioGroup row name="theme-mode" value={themeState} onChange={handleChangeThemeState}>
        <FormControlLabel value="light" control={<Radio />} label={language.settings.light} />
        <FormControlLabel value="dark" control={<Radio />} label={language.settings.dark} />
        <FormControlLabel value="system" control={<Radio />} label={language.settings.system} />
      </RadioGroup>
    </StyledSetListItem>
  );
}
