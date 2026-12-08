export const getLocalStorageItem = (key: string): string | null =>
    window.localStorage.getItem(key);

export const setLocalStorageItem = (key: string, value: string): void => {
    window.localStorage.setItem(key, value);
};

export const removeLocalStorageItem = (key: string): void => {
    window.localStorage.removeItem(key);
};
