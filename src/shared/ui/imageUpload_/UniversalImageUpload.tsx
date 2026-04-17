import { useCallback, useState, type FC } from 'react'
import { Eye, Loader, Pencil, Trash2 } from 'lucide-react'
import { showToast } from '@/shared/services/toast.service'
import { imageUpload } from '@/assets'
import { useDropzone } from 'react-dropzone'
import Modal from '../modal_/Modal'

export type UploadValue = {
  file: File
  preview: string
}

interface UniversalImageUploadProps {
  mode: 'base64' | 'file'
  value?: string | null
  onChange: (val: UploadValue | null) => void
  isLoading?: boolean
  setIsLoading?: (val: boolean) => void
  maxSizeMB?: number
  handleUpload?: (val: UploadValue | null) => void
  accept?: string[]
}

const UniversalImageUpload: FC<UniversalImageUploadProps> = ({
  mode,
  value,
  onChange,
  isLoading,
  handleUpload,
  setIsLoading,
  maxSizeMB = 5,
  accept = ['image/svg+xml', 'image/png', 'image/jpg'],
}) => {
  const maxSize = maxSizeMB * 1024 * 1024
  const [open, setOpen] = useState(false)

  const handleFile = useCallback(
    (file: File) => {
      if (file.size > maxSize) {
        showToast(`Max size ${maxSizeMB}MB`, 'error')
        setIsLoading?.(false)
        return
      }

      if (!accept.includes(file.type)) {
        showToast('Invalid file format', 'error')
        setIsLoading?.(false)
        return
      }

      if (mode === 'file') {
        const preview = URL.createObjectURL(file)

        onChange({
          file,
          preview,
        })

        setIsLoading?.(false)
      } else {
        const reader = new FileReader()
        reader.onloadend = () => {
          onChange({
            file,
            preview: reader.result as string,
          })

          setIsLoading?.(false)
        }
        reader.readAsDataURL(file)
      }
    },
    [mode, maxSize, accept, onChange, maxSizeMB, setIsLoading],
  )

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0]
      if (!file) return

      setIsLoading?.(true)
      handleFile(file)
    },
    [handleFile, setIsLoading],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: accept.reduce(
      (acc, type) => {
        acc[type] = []
        return acc
      },
      {} as Record<string, string[]>,
    ),
  })
  return (
    <div className="flex flex-col items-center">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-40 w-72 border-2 border-dashed rounded-xl">
          <Loader className="animate-spin" />
          <p className="text-sm text-gray-500 mt-1">Uploading...</p>
        </div>
      ) : value ? (
        <div className="relative h-40 w-72 border rounded-xl overflow-hidden group bg-gray-100">
          {/* preview */}
          <img src={value} className="h-full w-full object-contain" />
          <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
            {/*  trash */}
            <button
              type="button"
              onClick={() => onChange(null)}
              className="bg-white rounded-full p-1 text-red-500 hover:text-red-600 shadow"
              title="Delete"
            >
              <Trash2 size={16} />
            </button>

            {/* preview */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="bg-white rounded-full p-1 text-gray-600 hover:text-black shadow"
              title="Preview"
            >
              <Eye size={16} />
            </button>

            {/* edit */}
            <button
              type="button"
              onClick={() => handleUpload}
              className="bg-white rounded-full p-1 text-blue-500 hover:text-blue-600 shadow"
              title="Change Image"
            >
              <Pencil size={16} />
            </button>
          </div>
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={`flex flex-col items-center justify-center h-40 w-72 border-2 border-dashed rounded-xl cursor-pointer transition 
          ${isDragActive ? 'border-primary bg-primary/10' : 'hover:border-primary'}`}
        >
          <input {...getInputProps()} />

          <img src={imageUpload} alt="upload" className="w-12 h-12 mb-2" />

          <p className="text-sm text-gray-700">
            {isDragActive ? 'Drop image here' : 'Click to upload '}
            <span className="text-gray-500">or drag and drop</span>
          </p>

          <p className="text-xs text-gray-400 mt-1">
            {accept
              .map((type) => {
                if (type === 'image/svg+xml') return 'SVG'
                if (type === 'image/jpeg') return 'JPG'
                if (type === 'image/png') return 'PNG'
                return type.replace('image/', '').toUpperCase()
              })
              .join(', ')}
          </p>
        </div>
      )}

      <Modal
        size="lg"
        isOpen={open}
        className=""
        preview={value}
        onClose={() => setOpen(false)}
        title=""
      >
        <div className="mt-4 flex justify-end gap-2"></div>
      </Modal>
    </div>
  )
}

export default UniversalImageUpload
