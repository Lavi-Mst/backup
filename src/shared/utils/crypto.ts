export const encryptId = (id: string) => {
  return encodeURIComponent(btoa(id))
}

export const decryptId = (encoded: string) => {
  try {
    return atob(decodeURIComponent(encoded))
  } catch {
    return null
  }
}
