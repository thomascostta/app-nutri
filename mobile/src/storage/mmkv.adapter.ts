import { MMKV } from 'react-native-mmkv';

import type { KeyValueStorage } from './kv-storage';

const mmkv = new MMKV({ id: 'nutri-kv' });

export const mmkvAdapter: KeyValueStorage = {
  getItem(key) {
    return mmkv.getString(key) ?? null;
  },
  setItem(key, value) {
    mmkv.set(key, value);
  },
  removeItem(key) {
    mmkv.delete(key);
  },
};
