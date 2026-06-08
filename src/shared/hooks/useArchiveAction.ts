import { useState } from 'react'
import { useOpen } from '@/shared/hooks/useOpen'
import { useAppDispatch } from '@/shared/hooks/hook'

interface ArchiveItem {
  id: string
  isArchived: boolean
}

interface Props {
  archiveThunk: any
  onSuccess?: () => void
}

export const useArchiveAction = ({ archiveThunk, onSuccess }: Props) => {
  const dispatch = useAppDispatch()
  const [archiveData, setArchiveData] = useState<ArchiveItem | null>(null)
  const { isOpen, openModal, closeModal } = useOpen()

  const openArchiveModal = (id: string, isArchived: boolean) => {
    setArchiveData({ id, isArchived })
    openModal()
  }

  const handleArchiveToggle = async () => {
    if (!archiveData) return

    const res = await dispatch(
      archiveThunk({
        id: archiveData.id,
        isArchived: !archiveData.isArchived,
      }),
    ).unwrap()

    if (res?.statusCode === 200) {
      closeModal()
      setArchiveData(null)
      onSuccess?.()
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
