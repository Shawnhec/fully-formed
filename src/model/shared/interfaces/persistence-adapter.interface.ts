export interface PersistenceAdapter {
  /**
   * An optional prefix prepended to the key of every persistent form element
   * stored with this adapter, and used by `clearAllPersistentFormElements` to
   * identify those keys. Defaults to `ff-persistent-form-element`.
   */
  keyPrefix?: string;
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
  keys(): string[];
}
