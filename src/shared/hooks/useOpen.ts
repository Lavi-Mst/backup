import { useState } from 'react'

const useOpen = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false)

  function openModal() {
    setIsOpen(true)
  }

  function closeModal() {
    setIsOpen(false)
  }

  function toggle() {
    setIsOpen(!isOpen)
  }

  return {
    isOpen,
    openModal,
    closeModal,
    toggle,
  }
}

export default useOpen
