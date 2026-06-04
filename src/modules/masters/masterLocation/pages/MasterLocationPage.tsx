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
import { useAppDispatch, useAppSelector } from '@/shared/hooks/hook'
import InfoCard from '@/shared/ui/card/InfoCard'
import { Building2, MapPin, Plus } from 'lucide-react'
import ConfirmationModal from '@/shared/ui/modal/ConfirmationModal'
import { useOpen } from '@/shared/hooks/useOpen'
import TooltipText from '@/shared/components/tooltip/TooltipText'
import { useEffect } from 'react'
import { getAllLocationsThunk } from '../features/masterLocation.thunk'
import { useDebounce } from '@/shared/hooks/useDebounce'
import type { LocationListI } from '../types/masterLocation.type'

const filterOptions = [
  { label: 'Active', value: 'active', group: 'status' },
  { label: 'Inactive', value: 'inactive', group: 'status' },
  { label: 'Archive', value: 'archive' },
]

const MasterLocationPage = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { query, setSearch, setFilters, setLimit, setPage } = useTableQuery()
  const debouncedSearch = useDebounce(query.search, 500)
  const { loading, hasFetched, locationList } =
    useAppSelector((state) => state.masterLocation) || {}

  const {
    isOpen: isConfirmationModalOpen,
    openModal: openConfirmationModal,
    closeModal: closeConfirmationModal,
  } = useOpen()

  useEffect(() => {
    const isActive = query.filters?.includes('active')
      ? true
      : query.filters?.includes('inactive')
        ? false
        : undefined
    dispatch(
      getAllLocationsThunk({
        page: query.page,
        limit: query.limit,
        search: debouncedSearch,
        ...(isActive !== undefined && { isActive }),
      }),
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, query.page, query.filters, query.limit])

  const columns: Column<LocationListI>[] = [
    {
      header: 'Location Name',
      accessor: 'name',
      sortable: true,
      render: (row) => <p className="text-black m-0">{row.name}</p>,
    },
    {
      header: 'Description',
      accessor: 'description',
      render: (row) => <TooltipText text={row.description} />,
    },
    {
      header: 'Facility Type',
      accessor: 'facilityId',
      render: (row) => (
        <p className="text-sm text-black/70 max-w-[300px] truncate m-0">
          {row.facilityId}
        </p>
      ),
    },
    {
      header: 'Address',
      accessor: 'facilityAddress',
      render: (row) => <TooltipText text={row.facilityAddress} />,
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
        title="Master Location"
        breadcrumbs={[
          { label: 'Masters' },
          { label: 'Master Location', href: '/master-location' },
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
            label: 'Add Location',
            onClick: () => navigate('/master-location/add'),
            // disabled: !hasAddAccess,
            icon: <Plus size={16} />,
          },
        ]}
      />
      {loading ? (
        <Loader />
      ) : hasFetched && !locationList ? (
        <p>Data not found</p>
      ) : (
        <>
          <Table columns={columns} data={locationList?.data || []} />
          <Box
            data={locationList?.data || []}
            renderCard={(item) => (
              <InfoCard
                title={item?.name}
                description={item?.description}
                fields={[
                  {
                    value: item?.facilityId,
                    icon: <Building2 size={16} />,
                  },
                  {
                    value: item?.facilityAddress,
                    icon: <MapPin size={16} />,
                  },
                ]}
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
            totalPages={locationList?.pagination?.totalPages || 1}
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
        text="Are you sure you want to archive this location?"
        title="Archive Location"
        showCloseIcon={false}
        confirmText="Yes"
        cancelText="No"
      />
    </div>
  )
}

export default MasterLocationPage
