import { archive, pencilEdit } from '@/assets'
import PageHeader from '@/shared/components/pageHeader/PageHeader'
import { useTableQuery } from '@/shared/hooks/useTableQuery'
import Box from '@/shared/ui/card/Box'
import Button from '@/shared/ui/button/Button'
import Loader from '@/shared/ui/loader/Loader'
import Pagination from '@/shared/ui/pagination/Pagination'
import Table from '@/shared/ui/table/Table'
import type { Column } from '@/shared/ui/table/table.types'
import { useNavigate } from 'react-router-dom'
import { useAppSelector } from '@/shared/hooks/hook'
import InfoCard from '@/shared/ui/card/InfoCard'
import { Plus } from 'lucide-react'
import ConfirmationModal from '@/shared/ui/modal/ConfirmationModal'
import { useOpen } from '@/shared/hooks/useOpen'
import TooltipText from '@/shared/components/tooltip/TooltipText'

interface TherapyI {
  id: number
  therapyName: string
  description: string
}

const filterOptions = [
  { label: 'Active', value: 'active', group: 'status' },
  { label: 'Inactive', value: 'inactive', group: 'status' },
  { label: 'Archive', value: 'archive' },
]

const therapies: TherapyI[] = [
  {
    id: 1,
    therapyName: 'Downtown Medical Center',
    description: 'Multi-speciality healthcare facility with emergency services.',
  },
  {
    id: 2,
    therapyName: 'Green Valley Residency',
    description: 'Premium residential apartments with modern amenities.',
  },
  {
    id: 3,
    therapyName: 'Tech Park Hub',
    description: 'Corporate office space for IT and startup companies.',
  },
  {
    id: 4,
    therapyName: 'Sunrise Shopping Mall',
    description: 'Large shopping complex with entertainment zone.',
  },
  {
    id: 5,
    therapyName: 'Blue Ocean Resort',
    description: 'Luxury beachfront resort with spa and dining.',
  },
]

const MasterTherapyPage = () => {
  const navigate = useNavigate()
  const { query, setSearch, setFilters, setLimit, setPage } = useTableQuery()
  const { loading, hasFetched, therapyList } =
    useAppSelector((state) => state.masterTherapy) || {}

  const {
    isOpen: isConfirmationModalOpen,
    openModal: openConfirmationModal,
    closeModal: closeConfirmationModal,
  } = useOpen()

  const columns: Column<TherapyI>[] = [
    {
      header: 'Therapy Name',
      accessor: 'therapyName',
      sortable: true,
      render: (row) => <p className="text-black m-0">{row.therapyName}</p>,
    },
    {
      header: 'Description',
      accessor: 'description',
      render: (row) => <TooltipText text={row.description} />,
    },
    {
      header: 'Action',
      accessor: 'id',
      className: 'text-right',
      headerClassName: 'text-right',
      render: () => (
        <div className="flex justify-end gap-0">
          <Button
            iconOnly
            size="sm"
            className="w-0 h-0"
            icon={pencilEdit}
            onClick={() => {
              alert('Edit clicked')
            }}
          />
          <Button
            iconOnly
            size="sm"
            className="w-0 h-0"
            icon={archive}
            onClick={openConfirmationModal}
          />
        </div>
      ),
    },
  ]

  return (
    <div className="min-h-[87vh]  flex flex-col">
      <PageHeader
        title="Master Therapy"
        breadcrumbs={[
          { label: 'Masters' },
          { label: 'Master Therapy', href: '/master-therapy' },
        ]}
        titleClassName="text-3xl"
        showSearch
        searchValue={query.search}
        onSearchChange={setSearch}
        showFilter
        selectedFilters={query.filters}
        onApplyFilter={setFilters}
        filterOptions={filterOptions}
        actions={[
          {
            label: 'Add Therapy',
            onClick: () => navigate('/master-therapy/add'),
            // disabled: !hasAddAccess,
            icon: <Plus size={16} />,
          },
        ]}
      />
      {loading ? (
        <Loader />
      ) : hasFetched && !therapyList ? (
        <p>Data not found</p>
      ) : (
        <>
          <Table columns={columns} data={therapies} />
          <Box
            data={therapies}
            renderCard={(item) => (
              <InfoCard
                title={item.therapyName}
                description={item.description}
                actions={[
                  {
                    icon: pencilEdit,
                    onClick: () => alert('Edit'),
                  },
                  {
                    icon: archive,
                    onClick: openConfirmationModal,
                  },
                ]}
              />
            )}
          />

          <Pagination
            currentPage={query.page}
            totalPages={therapyList?.pagination?.totalPages || 10}
            onPageChange={setPage}
            limit={query.limit}
            onLimitChange={setLimit}
          />
        </>
      )}
      <ConfirmationModal
        isOpen={isConfirmationModalOpen}
        closeModal={closeConfirmationModal}
        onConfirm={() => {
          alert('Archive confirmed')
          closeConfirmationModal()
        }}
        text="Are you sure you want to archive this therapy?"
        title="Archive Therapy"
        showCloseIcon={false}
        confirmText="Yes"
        cancelText="No"
      />
    </div>
  )
}

export default MasterTherapyPage
