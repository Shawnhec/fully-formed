import { describe, test, expect, afterEach, vi } from 'vitest';
import {
  clearAllPersistentFormElements,
  createPersistenceKey,
  PersistentField,
} from '../../../model';
import { FakePersistenceAdapter } from '../../../test-utils';

describe('PersistentField', () => {
  afterEach(() => clearAllPersistentFormElements());

  test(`If a custom persistence adapter is provided, its value property is
  set to the value read from the adapter.`, () => {
    const adapter = new FakePersistenceAdapter();
    const key = 'firstName';
    const storedValue = 'John';

    adapter.set(
      createPersistenceKey(key),
      JSON.stringify({ value: storedValue }),
    );

    const field = new PersistentField({
      name: 'firstName',
      key,
      defaultValue: '',
      persistenceAdapter: adapter,
    });

    expect(field.state.value).toBe(storedValue);
  });

  test(`If a custom persistence adapter is provided, the value in the adapter
  is updated when its value property is updated, and session storage is not
  used.`, () => {
    const adapter = new FakePersistenceAdapter();
    const key = 'firstName';

    const field = new PersistentField({
      name: 'firstName',
      key,
      defaultValue: '',
      persistenceAdapter: adapter,
    });

    const updatedValue = 'John';
    field.setValue(updatedValue);

    expect(JSON.parse(adapter.get(createPersistenceKey(key))!).value).toBe(
      updatedValue,
    );
    expect(sessionStorage.getItem(createPersistenceKey(key))).toBeNull();
  });

  test(`If the custom persistence adapter has a keyPrefix, it is used to read
  and write the field's value.`, () => {
    const adapter = new FakePersistenceAdapter();
    adapter.keyPrefix = 'my-app';
    const key = 'firstName';

    adapter.set(
      createPersistenceKey(key, 'my-app'),
      JSON.stringify({ value: 'John' }),
    );

    const field = new PersistentField({
      name: 'firstName',
      key,
      defaultValue: '',
      persistenceAdapter: adapter,
    });

    expect(field.state.value).toBe('John');

    field.setValue('Jane');

    expect(
      JSON.parse(adapter.get(createPersistenceKey(key, 'my-app'))!).value,
    ).toBe('Jane');
    expect(adapter.get(createPersistenceKey(key))).toBeNull();
  });

  test(`If its state has not yet been stored in session storage, its value 
  property is set to the default.`, () => {
    const field = new PersistentField({
      name: 'firstName',
      key: 'firstName',
      defaultValue: '',
    });

    expect(field.state.value).toBe('');
  });

  test(`If its state has been stored in session storage, its value property 
  is set to the value read from storage.`, () => {
    const key = 'firstName';
    const storedValue = 'John';

    sessionStorage.setItem(
      createPersistenceKey(key),
      JSON.stringify({ value: storedValue }),
    );

    const field = new PersistentField({
      name: 'firstName',
      key,
      defaultValue: '',
    });

    expect(field.state.value).toBe(storedValue);
  });

  test(`When its value property is updated, the value in session storage is 
  updated.`, () => {
    const key = 'firstName';

    const field = new PersistentField({
      name: 'firstName',
      key,
      defaultValue: '',
    });

    const updatedValue = 'John';
    field.setValue(updatedValue);
    expect(
      JSON.parse(sessionStorage.getItem(createPersistenceKey(key))!).value,
    ).toBe(updatedValue);
  });

  test(`When reset() is called, its value property is set to the default,
  not the value stored in session storage.`, () => {
    const key = 'firstName';
    const storedValue = 'John';

    sessionStorage.setItem(
      createPersistenceKey(key),
      JSON.stringify({ value: storedValue }),
    );

    const field = new PersistentField({
      name: 'firstName',
      key,
      defaultValue: '',
    });

    expect(field.state.value).toBe(storedValue);

    field.reset();
    expect(field.state.value).toBe('');
  });

  test(`sessionStorage is not accessed in the constructor if window is 
  undefined.`, () => {
    const temp = window;
    window = undefined as any;
    /* 
      Here, the prototype of sessionStorage must be spied on to actually 
      check whether or not the getItem method was called because of the way
      the storage APIs are implemented in jsdom.
    */
    const spy = vi.spyOn(Object.getPrototypeOf(sessionStorage), 'getItem');

    new PersistentField({
      name: 'firstName',
      key: 'firstName',
      defaultValue: 'John',
    });

    expect(spy).not.toHaveBeenCalled();
    window = temp;
    spy.mockRestore();
  });
});
