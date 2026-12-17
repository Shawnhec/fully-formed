import { PERSISTENCE_KEY_PREFIX } from '../../constants';
import { PersistenceAdapter } from '../../shared';
import { SessionStoragePersistenceAdapter } from '../classes';

export function clearAllPersistentFormElements(
  persistenceAdapter?: PersistenceAdapter,
): void {
  const adapter = persistenceAdapter ?? new SessionStoragePersistenceAdapter();
  const prefix = `${adapter.keyPrefix ?? PERSISTENCE_KEY_PREFIX}:`;
  const keys = adapter.keys();
  for (const key of keys) {
    if (key.startsWith(prefix)) {
      adapter.remove(key);
    }
  }
}
