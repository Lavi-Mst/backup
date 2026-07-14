import { useEffect } from 'react'
import { archive, noData, pencilEdit } from '@/assets'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import {
  archiveUnarchiveLocationThunk,
  getAllLocationsThunk,
} from '../features/location.thunk'
import type { LocationListI } from '../types/location.type'
import { ROUTES } from '@/routes/route.constant'
import { locationFilterOptions } from '../constants/steps.constant'
import { LOCATION_FIELDS } from '../constants/fields.constant'
import {
  Box,
  Button,
  ConfirmationModal,
  encryptId,
  getBooleanFilterValue,
  InfoCard,
  Loader,
  NoData,
  PageHeader,
  Pagination,
  Table,
  TooltipText,
  useAppDispatch,
  useAppSelector,
  useArchiveAction,
  useDebounce,
  useTableQuery,
  type Column,
} from '@/shared'

const LocationListPage = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { query, setSearch, setFilters, setLimit, setPage } = useTableQuery()
  const debouncedSearch = useDebounce(query.search, 500)
  const { loading, hasFetched, locationList } =
    useAppSelector((state) => state.masterLocation) || {}

  const getLocations = async () => {
    const isActive = getBooleanFilterValue(query.filters, 'active', 'inactive')
    const isArchived = getBooleanFilterValue(query.filters, 'archive', 'unarchive')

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

  const handleNavigateAddUpdate = (mode: 'add' | 'update' = 'add', id?: string) => {
    if (mode === 'add') {
      navigate(ROUTES.MASTERS.LOCATION.ADD.path)
    } else {
      navigate(`${ROUTES.MASTERS.LOCATION.UPDATE.getPath(encryptId(id || ''))}`)
    }
  }

  const columns: Column<LocationListI>[] = [
    {
      header: LOCATION_FIELDS.NAME.label,
      accessor: LOCATION_FIELDS.NAME.name,
      sortable: true,
      render: (row) => <p className="text-black m-0">{row.name}</p>,
    },
    {
      header: LOCATION_FIELDS.DESCRIPTION.label,
      accessor: LOCATION_FIELDS.DESCRIPTION.name,
      render: (row) => <TooltipText text={row.description} />,
    },
    {
      header: LOCATION_FIELDS.FACILITY_ID.label,
      accessor: LOCATION_FIELDS.FACILITY_ID.name,
      render: (row) => (
        <p className="text-sm text-black/70 max-w-[300px] truncate m-0">
          {row.facilityName}
        </p>
      ),
    },
    {
      header: LOCATION_FIELDS.FACILITY_ADDRESS.label,
      accessor: LOCATION_FIELDS.FACILITY_ADDRESS.name,
      render: (row) => <TooltipText text={row.facilityAddress} />,
    },
    {
      header: 'Action',
      accessor: LOCATION_FIELDS.ID.name,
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
              handleNavigateAddUpdate('update', row?.[LOCATION_FIELDS.ID.name])
            }
          />
          <Button
            iconOnly
            size="sm"
            className="w-0 h-0"
            icon={archive}
            onClick={() => {
              openArchiveModal(
                row?.[LOCATION_FIELDS.ID.name],
                row?.[LOCATION_FIELDS.IS_ARCHIVED.name],
              )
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
        filterOptions={locationFilterOptions}
        actions={[
          {
            label: 'Add Location',
            onClick: () => handleNavigateAddUpdate(),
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
                title={item?.[LOCATION_FIELDS.NAME.name]}
                showDescription
                description={item?.[LOCATION_FIELDS.DESCRIPTION.name]}
                fields={[
                  {
                    value: item?.[LOCATION_FIELDS.FACILITY_ID.name],
                    label: 'Facility Type',
                  },
                  {
                    value: item?.[LOCATION_FIELDS.FACILITY_ADDRESS.name],
                    label: 'Address',
                  },
                ]}
                actions={[
                  {
                    icon: pencilEdit,
                    onClick: () =>
                      handleNavigateAddUpdate('update', item?.[LOCATION_FIELDS.ID.name]),
                  },
                  {
                    icon: archive,
                    onClick: () =>
                      openArchiveModal(
                        item?.[LOCATION_FIELDS.ID.name],
                        item?.[LOCATION_FIELDS.IS_ARCHIVED.name],
                      ),
                  },
                ]}
              />
            )}
          />
          <div className="mt-3">
            <Pagination
              currentPage={query.page}
              totalPages={locationList?.pagination?.totalPages || 1}
              onPageChange={setPage}
              limit={query.limit}
              onLimitChange={setLimit}
            />
          </div>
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

export default LocationListPage
