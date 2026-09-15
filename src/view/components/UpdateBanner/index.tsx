import { useState } from 'react';
import { useSelector } from 'react-redux';

import { Alert, Button, Snackbar } from '@mui/material';

import { RootState } from '../../../redux/store';

// Shown when a new build of the app has been installed by the service worker
// and is waiting to take over. Tapping the button activates it and reloads.
export default function UpdateBanner() {
  const { isUpdateAvailable } = useSelector((state: RootState) => state.update);
  const { language } = useSelector((state: RootState) => state.settings);
  const [isUpdating, setIsUpdating] = useState(false);

  async function handleUpdate(): Promise<void> {
    setIsUpdating(true);
    const registration = await navigator.serviceWorker.getRegistration();
    const waitingWorker = registration?.waiting;

    if (!waitingWorker) {
      // The new worker already took over (e.g. another tab updated), so a reload is enough.
      window.location.reload();
      return;
    }

    navigator.serviceWorker.addEventListener(
      'controllerchange',
      () => {
        window.location.reload();
      },
      { once: true }
    );
    waitingWorker.postMessage({ type: 'SKIP_WAITING' });
  }

  return (
    <Snackbar
      open={isUpdateAvailable}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      sx={{ bottom: '100px' }}>
      <Alert
        severity="info"
        action={
          <Button color="inherit" size="small" disabled={isUpdating} onClick={handleUpdate}>
            {language.update.update}
          </Button>
        }>
        {language.update.newVersion}
      </Alert>
    </Snackbar>
  );
}
