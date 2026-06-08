import { useEffect, useState } from 'react'

function resolveInitialValue(initialValue) {
  return initialValue instanceof Function ? initialValue() : initialValue
}

export default function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === 'undefined') {
      return resolveInitialValue(initialValue)
    }

    try {
      const item = window.localStorage.getItem(key)

      if (item !== null) {
        return JSON.parse(item)
      }
    } catch (error) {
      console.error(`Could not read localStorage key "${key}"`, error)
    }

    return resolveInitialValue(initialValue)
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch (error) {
      console.error(`Could not save localStorage key "${key}"`, error)
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}
