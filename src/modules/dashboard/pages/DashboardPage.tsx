import Button from '@/shared/ui/button_/Button'
import Dropdown from '@/shared/ui/dropdown_/Dropdown'
import Modal from '@/shared/ui/modal_/Modal'
import Pagination from '@/shared/ui/pagination_/Pagination'
import Table from '@/shared/ui/table_/Table'
import type { Column } from '@/shared/ui/table_/table.types'
import { showToast } from '@/shared/services/toast.service'
import { useState } from 'react'
import UniversalImageUpload, {
  type UploadValue,
} from '@/shared/ui/imageUpload_/UniversalImageUpload'
import Search from '@/shared/ui/search_/Search'
import Box from '@/shared/ui/box_/Box'
import PageHeader from '@/shared/components/pageHeader/PageHeader'

type User = {
  id: number
  name: string
  email: string
  role: string
}

const options = [
  { label: 'India', value: 'india', key: '1' },
  { label: 'USA', value: 'usa', key: '2' },
  { label: 'UK', value: 'uk', key: '3' },
  { label: 'Canada', value: 'canada', key: '4' },
]
const users = [
  {
    id: 1,
    name: 'Rishav Kumar',
    email: 'rishav@gmail.com',
    role: 'Admin',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Amit Sharma',
    email: 'amit@gmail.com',
    role: 'User',
    status: 'Inactive',
  },
  {
    id: 3,
    name: 'Priya Singh',
    email: 'priya@gmail.com',
    role: 'Manager',
    status: 'Active',
  },
  {
    id: 4,
    name: 'Rahul Verma',
    email: 'rahul@gmail.com',
    role: 'User',
    status: 'Active',
  },
  {
    id: 5,
    name: 'Sneha Patel',
    email: 'sneha@gmail.com',
    role: 'Admin',
    status: 'Inactive',
  },
]
const columns: Column<User>[] = [
  { header: 'Name', accessor: 'name' },
  { header: 'Email', accessor: 'email' },
  {
    header: 'Action',
    accessor: 'id',
    render: (row) => (
      <Button onClick={() => alert(row.id)} iconOnly size="sm" icon={<h1>pen</h1>} />
    ),
  },
  {
    header: 'Date',
    accessor: 'id',
    sortable: true,
    sortKey: 'createdAt',
  },
]

type Option = {
  label: string
  value: string
  key: string
}
const DashboardPage = () => {
  const [value, setValue] = useState<Option[]>([])
  const [open, setOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [sortBy, setSortBy] = useState<string | null>(null)
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
  const [preview, setPreview] = useState<string | null>(null)
  const [previewbase, setPreviewbase] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const handleSort = (key: string, order: 'asc' | 'desc') => {
    setSortBy(key)
    setSortOrder(order)
    console.error(file, 'u')
  }
  return (
    <>
      <PageHeader title="Dashboard" />
      <Button
        iconOnly
        icon={<h1>df</h1>}
        size="sm"
        onClick={() => showToast('hi', 'error')}
      />

      <Dropdown
        options={options}
        isMulti={true}
        value={value}
        onChange={setValue}
        labelKey="value"
        valueKey="key"
        isSearchable
        placeholder="Select country"
      />
      <Search />
      <>
        <Button onClick={() => setOpen(true)} buttonText="Open Modal" />

        <Modal
          size="sm"
          isOpen={open}
          onClose={() => setOpen(false)}
          title="Confirm Action"
        >
          <p>Are you sure you want to proceed?</p>

          <div className="mt-4 flex justify-end gap-2">
            <Button onClick={() => setOpen(false)} buttonText="Cancel" />

            <Button onClick={() => alert('Confirmed')} buttonText="Confirm" />
          </div>
        </Modal>
        <Table
          columns={columns}
          data={users}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={handleSort}
        />
        <Box data={users} />

        <Pagination currentPage={page} totalPages={10} onPageChange={setPage} />

        {/* file uplaod */}
        <UniversalImageUpload
          mode="file"
          value={preview}
          isLoading={loading}
          setIsLoading={setLoading}
          onChange={(val: UploadValue | null) => {
            if (!val) {
              if (preview?.startsWith('blob:')) {
                URL.revokeObjectURL(preview)
              }
              setPreview(null)
              setFile(null)
              return
            }

            setFile(val.file)
            setPreview(val.preview)
          }}
        />

        {/* base 64 */}
        <UniversalImageUpload
          mode="base64"
          value={previewbase}
          isLoading={loading}
          setIsLoading={setLoading}
          onChange={(val: UploadValue | null) => {
            if (!val) {
              if (preview?.startsWith('blob:')) {
                URL.revokeObjectURL(preview)
              }
              setPreviewbase(null)
              setFile(null)
              return
            }

            setFile(val.file)
            setPreviewbase(val.preview)
          }}
        />
      </>
    </>
  )
}

export default DashboardPage
