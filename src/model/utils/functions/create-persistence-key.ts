import { PERSISTENCE_KEY_PREFIX } from '../../constants';

export function createPersistenceKey(
  key: string,
  keyPrefix: string = PERSISTENCE_KEY_PREFIX,
): string {
  return `${keyPrefix}:${key}`;
}
