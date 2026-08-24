import { createQueryPersister } from './create-query-persister';
import type { KeyValueStorage } from './kv-storage';
import { mmkvAdapter } from './mmkv.adapter';
import * as secureToken from './secure-token';

/** Trocar lib de KV = alterar só esta linha. */
export const keyValueStorage: KeyValueStorage = mmkvAdapter;

export const queryPersister = createQueryPersister(keyValueStorage);

export { createQueryPersister, type KeyValueStorage, secureToken };
