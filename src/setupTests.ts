import * as matchers from '@testing-library/jest-dom/matchers';
import { expect } from 'vitest';

expect.extend(matchers);

const localStorageData = new Map<string, string>();

const localStorageStub: Storage = {
  get length() {
    return localStorageData.size;
  },
  clear: () => localStorageData.clear(),
  getItem: (key) => localStorageData.get(key) ?? null,
  key: (index) => Array.from(localStorageData.keys())[index] ?? null,
  removeItem: (key) => {
    localStorageData.delete(key);
  },
  setItem: (key, value) => {
    localStorageData.set(key, String(value));
  },
};

Object.defineProperty(window, 'localStorage', {
  configurable: true,
  value: localStorageStub,
});
