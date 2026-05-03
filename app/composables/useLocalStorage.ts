export default function () {
  const prefix = 'e621-top.';

  function getItem<K extends keyof E6Storage>(key: K): E6Storage[K] | null {
    const storage = window.localStorage;
    const value = storage.getItem(prefix + key) || storage.getItem(key);
    if (!value) return null;
    return JSON.parse(value) as E6Storage[K];
  }

  function setItem<K extends keyof E6Storage>(key: K, value: E6Storage[K]) {
    const storage = window.localStorage;
    storage.setItem(prefix + key, JSON.stringify(value));
  }

  return {
    getItem,
    setItem,
  };
}
