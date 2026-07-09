import { useState } from 'react'
import type { AsyncThunk } from '@reduxjs/toolkit'
import useOpen from './useOpen'
import { useAppDispatch } from './hook'

interface ArchiveItem {
  id: string
  isArchived: boolean
}

interface ArchivePayload {
  id: string
  isArchived: boolean
}

interface Props<TResponse extends { statusCode: number }> {
  archiveThunk: AsyncThunk<TResponse, ArchivePayload, object>
  onSuccess?: (response: TResponse) => void
}

const useArchiveAction = <TResponse extends { statusCode: number }>({
  archiveThunk,
  onSuccess,
}: Props<TResponse>) => {
  const dispatch = useAppDispatch()
  const [archiveData, setArchiveData] = useState<ArchiveItem | null>(null)
  const { isOpen, openModal, closeModal } = useOpen()

  const openArchiveModal = (id: string, isArchived: boolean) => {
    setArchiveData({ id, isArchived })
    openModal()
  }

  const handleArchiveToggle = async () => {
    if (!archiveData) return

    const response = await dispatch(
      archiveThunk({
        id: archiveData.id,
        isArchived: !archiveData.isArchived,
      }),
    ).unwrap()

    if (response.statusCode === 200) {
      closeModal()
      setArchiveData(null)
      onSuccess?.(response)
    }
  }

  return {
    archiveData,
    isOpen,
    closeModal,
    openArchiveModal,
    handleArchiveToggle,
  }
}

export default useArchiveAction
