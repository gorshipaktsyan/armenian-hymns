import { Button } from '@mui/material';
import { styled } from '@mui/material/styles';

const BookmarksStyledComponents = {
  StyledOpenButton: styled(Button)(({ theme }) => ({
    border: '1px solid',
    width: '150px',
    color: theme.palette.text.primary,
    '&:hover': {
      backgroundColor: theme.palette.rowHover
    }
  }))
};

export default BookmarksStyledComponents;
