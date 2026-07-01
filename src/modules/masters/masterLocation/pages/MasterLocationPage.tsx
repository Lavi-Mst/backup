import { archive, noData, pencilEdit } from '@/assets'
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
import { Plus } from 'lucide-react'
import ConfirmationModal from '@/shared/ui/modal/ConfirmationModal'
import TooltipText from '@/shared/components/tooltip/TooltipText'
import { useEffect } from 'react'
import {
  archiveUnarchiveLocationThunk,
  getAllLocationsThunk,
} from '../features/masterLocation.thunk'
import { useDebounce } from '@/shared/hooks/useDebounce'
import type { LocationListI } from '../types/masterLocation.type'
import { encryptId } from '@/shared/utils/crypto'
import { useArchiveAction } from '@/shared/hooks/useArchiveAction'
import NoData from '@/shared/ui/noData/NoData'
import { ROUTES } from '@/routes/route.constant'

const filterOptions = [
  { label: 'Active', value: 'active', group: 'status' },
  { label: 'Inactive', value: 'inactive', group: 'status' },
  { label: 'Archive', value: 'archive', group: 'archive' },
  { label: 'UnArchive', value: 'unarchive', group: 'archive' },
]

const MasterLocationPage = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { query, setSearch, setFilters, setLimit, setPage } = useTableQuery()
  const debouncedSearch = useDebounce(query.search, 500)
  const { loading, hasFetched, locationList } =
    useAppSelector((state) => state.masterLocation) || {}

  const getLocations = async () => {
    const isActive = query.filters?.includes('active')
      ? true
      : query.filters?.includes('inactive')
        ? false
        : undefined

    const isArchived = query.filters?.includes('archive')
      ? true
      : query.filters?.includes('unarchive')
        ? false
        : undefined

    dispatch(
      getAllLocationsThunk({
        page: query.page,
        limit: query.limit,
        search: debouncedSearch,
        ...(isActive !== undefined && { isActive }),
        ...(isArchived !== undefined && { isArchived }),
      }),
    )
  }

  const { archiveData, isOpen, closeModal, openArchiveModal, handleArchiveToggle } =
    useArchiveAction({
      archiveThunk: archiveUnarchiveLocationThunk,
      onSuccess: getLocations,
    })

  useEffect(() => {
    getLocations()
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
          {row.facilityName}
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
      render: (row) => (
        <div className="flex justify-end gap-0">
          <Button
            iconOnly
            size="sm"
            className="w-0 h-0"
            icon={pencilEdit}
            onClick={() =>
              navigate(`${ROUTES.MASTERS.LOCATION.UPDATE.getPath(encryptId(row?.id))}`)
            }
          />
          <Button
            iconOnly
            size="sm"
            className="w-0 h-0"
            icon={archive}
            onClick={() => {
              openArchiveModal(row.id, row?.isArchived)
            }}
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
          { label: 'Master Location', href: ROUTES.MASTERS.LOCATION.LIST.path },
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
            onClick: () => navigate(ROUTES.MASTERS.LOCATION.ADD.path),
            // disabled: !hasAddAccess,
            icon: <Plus size={16} />,
          },
        ]}
      />
      {loading ? (
        <Loader />
      ) : hasFetched && !locationList?.data?.length ? (
        <NoData
          logo={noData}
          name="Location"
          para="Create your first Location to start managing treatment programs."
          onClick={ROUTES.MASTERS.LOCATION.ADD.path}
        />
      ) : (
        <>
          <Table columns={columns} data={locationList?.data || []} />
          <Box
            data={locationList?.data || []}
            renderCard={(item) => (
              <InfoCard
                title={item?.name}
                showDescription
                description={item?.description}
                fields={[
                  {
                    value: item?.facilityName,
                    label: 'Facility Type',
                  },
                  {
                    value: item?.facilityAddress,
                    label: 'Address',
                  },
                ]}
                actions={[
                  {
                    icon: pencilEdit,
                    onClick: () =>
                      navigate(
                        `${ROUTES.MASTERS.LOCATION.UPDATE.getPath(encryptId(item?.id))}`,
                      ),
                  },
                  {
                    icon: archive,
                    onClick: () => openArchiveModal(item.id, item.isArchived),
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
        isOpen={isOpen}
        closeModal={closeModal}
        onConfirm={() => {
          if (archiveData) {
            handleArchiveToggle()
          }
        }}
        text={`Are you sure you want to ${archiveData?.isArchived ? 'unarchive' : 'archive'} this location?`}
        title={` ${archiveData?.isArchived ? 'Unarchive' : 'Archive'} Location`}
        showCloseIcon={false}
        confirmText="Yes"
        cancelText="No"
      />
    </div>
  )
}

export default MasterLocationPage
