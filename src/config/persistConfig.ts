import { createTransform } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import autoMergeLevel2 from 'redux-persist/lib/stateReconciler/autoMergeLevel2';

import { armenian, InitStateNames } from './constants';

// `language` is a static constant, so it is stripped before persisting and put
// back on rehydrate. Otherwise UI strings added in a newer release would be
// shadowed by the copy saved by an older version of the app.
const settingsTransform = createTransform(
  (inboundState: Record<string, unknown>) => {
    const { language, ...rest } = inboundState;
    return rest;
  },
  (outboundState: Record<string, unknown>) => ({
    ...outboundState,
    language: armenian
  }),
  { whitelist: [InitStateNames.settings] }
);

const persistConfig = {
  key: armenian.key,
  storage,
  whitelist: [InitStateNames.bookmarks, InitStateNames.history, InitStateNames.settings],
  // Merge one level deeper so settings added in a new release keep their
  // defaults instead of being dropped by the persisted settings object.
  stateReconciler: autoMergeLevel2,
  transforms: [settingsTransform]
};

export default persistConfig;
