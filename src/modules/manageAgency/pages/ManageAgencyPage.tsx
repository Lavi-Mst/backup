import PageHeader from '@/shared/components/pageHeader/PageHeader'
import { Plus } from 'lucide-react'
import { useState } from 'react'

const ManageAgencyPage = () => {
  const [search, setSearch] = useState('')
  return (
    <>
      <PageHeader
        title="Manage Agencies"
        showSearch
        searchValue={search}
        onSearchChange={setSearch}
        showFilter
        filterOptions={[
          { label: 'Filter Name 1', value: '1' },
          { label: 'Filter Name 2', value: '2' },
          { label: 'Filter Name 3', value: '3' },
          { label: 'Filter Name 4', value: '4' },
          { label: 'Filter Name 5', value: '5' },
        ]}
        onApplyFilter={(data) => console.error('filters:', data)}
        actions={[
          {
            label: 'Add Agency',
            onClick: () => console.error('add'),
            icon: <Plus size={16} />,
          },
        ]}
      />
    </>
  )
}

export default ManageAgencyPage
