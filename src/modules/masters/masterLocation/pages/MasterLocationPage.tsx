import PageHeader from '@/shared/components/pageHeader/PageHeader'
import { useTableQuery } from '@/shared/hooks/useTableQuery'
import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const MasterLocationPage = () => {
  const navigate = useNavigate()
  const { query, setSearch, setFilters } = useTableQuery()
  return (
    <div>
      <PageHeader
        title="Master Location"
        titleClassName="text-xl font-semibold"
        showSearch
        pathStepper="Master Filters"
        searchValue={query.search}
        onSearchChange={setSearch}
        showFilter
        // selectedFilters={query.filters}
        onApplyFilter={setFilters}
        // filterOptions={filterOptions}
        actions={[
          {
            label: 'Add Agency',
            onClick: () => navigate('/master-location/add'),
            icon: <Plus size={12} />,
            // disabled: !hasAddAccess,
          },
        ]}
      />
    </div>
  )
}

export default MasterLocationPage
