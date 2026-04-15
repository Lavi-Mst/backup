import type { StorageTypeI } from '@/shared/types/redux.type'

const createStorage = (): StorageTypeI => {
  if (typeof window === 'undefined') {
    return {
      getItem: async () => null,
      setItem: async () => {},
      removeItem: async () => {},
    }
  }

  return {
    getItem: async (key: string) => localStorage.getItem(key),
    setItem: async (key: string, value: string) => {
      localStorage.setItem(key, value)
    },
    removeItem: async (key: string) => {
      localStorage.removeItem(key)
    },
  }
}

export const storage = createStorage()
