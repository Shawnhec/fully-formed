import { PersistenceAdapter } from '../../shared';

/**
 * The default {@link PersistenceAdapter}, which reads from and writes to
 * `sessionStorage`.
 *
 * Every method first checks whether `window` is defined. When it is not (for
 * example, while a component is rendered on the server by a framework such as
 * Next.js), `sessionStorage` does not exist, so rather than throwing, the
 * adapter behaves as if the storage were empty: reads return `null` or `[]`,
 * and writes are ignored. This allows persistent form elements to be
 * constructed during server-side rendering. Stored values are only restored
 * and saved in the browser.
 */
export class SessionStoragePersistenceAdapter implements PersistenceAdapter {
  /**
   * An optional custom prefix for persistent form element keys. See
   * {@link PersistenceAdapter.keyPrefix}.
   */
  public keyPrefix?: string;

  /**
   * @returns The keys in session storage, or an empty array if `window` is
   * undefined.
   */
  keys(): string[] {
    if (typeof window === 'undefined') return [];
    return Object.keys(sessionStorage);
  }

  /**
   * @returns The value stored under `key`, or `null` if there is none or if
   * `window` is undefined.
   */
  get(key: string): string | null {
    if (typeof window === 'undefined') return null;
    return sessionStorage.getItem(key);
  }

  /**
   * Stores `value` under `key`. Does nothing if `window` is undefined.
   */
  set(key: string, value: string): void {
    if (typeof window === 'undefined') return;
    sessionStorage.setItem(key, value);
  }

  /**
   * Removes the value stored under `key`. Does nothing if `window` is
   * undefined.
   */
  remove(key: string): void {
    if (typeof window === 'undefined') return;
    sessionStorage.removeItem(key);
  }
}
