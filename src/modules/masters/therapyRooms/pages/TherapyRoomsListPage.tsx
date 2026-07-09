import { useNavigate } from 'react-router-dom'
import { archive, noData, pencilEdit } from '@/assets'
import { Plus } from 'lucide-react'
import {
  archiveUnarchiveTherapyRoomThunk,
  getAllTherapiesRoomThunk,
} from '../features/therapyRooms.thunk'
import { useEffect } from 'react'
import type { TherapyRoomsI } from '../types/therapyRooms.type'
import { filterOptions, NoDataContent } from '../constants/constant'
import { ROUTES } from '@/routes/route.constant'
import { THERAPY_ROOM_FIELDS } from '../constants/fields.constant'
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

const TherapyRoomsListPage = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { query, setSearch, setFilters, setLimit, setPage } = useTableQuery()
  const debouncedSearch = useDebounce(query.search, 500)
  const { loading, hasFetched, therapyRoomList } =
    useAppSelector((state) => state.masterTherapyRooms) || {}

  const getTherapies = async () => {
    const isActive = getBooleanFilterValue(query.filters, 'active', 'inactive')
    const isArchived = getBooleanFilterValue(query.filters, 'archive', 'unarchive')

    dispatch(
      getAllTherapiesRoomThunk({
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
      archiveThunk: archiveUnarchiveTherapyRoomThunk,
      onSuccess: getTherapies,
    })

  useEffect(() => {
    getTherapies()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, query.page, query.filters, query.limit])

  const handleNavigateAddUpdate = (mode: 'add' | 'update' = 'add', id?: string) => {
    if (mode === 'add') {
      navigate(ROUTES.MASTERS.THERAPY_ROOMS.ADD.path)
    } else {
      navigate(`${ROUTES.MASTERS.THERAPY_ROOMS.UPDATE.getPath(encryptId(id || ''))}`)
    }
  }

  const columns: Column<TherapyRoomsI>[] = [
    {
      header: THERAPY_ROOM_FIELDS.NAME.label,
      accessor: THERAPY_ROOM_FIELDS.NAME.name,
      sortable: true,
      render: (row) => (
        <p className="text-black m-0">{row[THERAPY_ROOM_FIELDS.NAME.name]}</p>
      ),
    },
    {
      header: THERAPY_ROOM_FIELDS.DESCRIPTION.label,
      accessor: THERAPY_ROOM_FIELDS.DESCRIPTION.name,
      render: (row) => <TooltipText text={row[THERAPY_ROOM_FIELDS.DESCRIPTION.name]} />,
    },
    {
      header: THERAPY_ROOM_FIELDS.CAPACITY.label,
      accessor: THERAPY_ROOM_FIELDS.CAPACITY.name,
      render: (row) => <TooltipText text={row?.[THERAPY_ROOM_FIELDS.CAPACITY.name]} />,
    },
    {
      header: 'Action',
      accessor: THERAPY_ROOM_FIELDS.ID.name,
      className: 'text-right',
      headerClassName: 'text-right',
      render: (row) => (
        <div className="flex justify-end gap-0">
          <Button
            iconOnly
            size="sm"
            className="w-0 h-0"
            icon={pencilEdit}
            onClick={() => handleNavigateAddUpdate('update', row?.id)}
          />
          <Button
            iconOnly
            size="sm"
            className="w-0 h-0"
            icon={archive}
            onClick={() => {
              openArchiveModal(row?.id ?? '', row?.isArchived ?? false)
            }}
          />
        </div>
      ),
    },
  ]

  return (
    <div className="min-h-[87vh]  flex flex-col">
      <PageHeader
        title="Master Therapy Rooms"
        breadcrumbs={[
          { label: 'Masters' },
          { label: 'Master Therapy Rooms', href: ROUTES.MASTERS.THERAPY_ROOMS.LIST.path },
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
            label: 'Add Therapy Rooms',
            onClick: () => handleNavigateAddUpdate(),
            // disabled: !hasAddAccess,
            icon: <Plus size={16} />,
          },
        ]}
      />
      {loading ? (
        <Loader />
      ) : hasFetched && !therapyRoomList?.data?.length ? (
        <NoData
          logo={noData}
          name="Therapy Rooms"
          para="Create your first Therapy Rooms to start managing treatment programs."
          onClick={ROUTES.MASTERS.THERAPY_ROOMS.ADD.path}
          whatCanYouDo={NoDataContent}
        />
      ) : (
        <>
          <Table columns={columns} data={therapyRoomList?.data || []} />
          <Box
            data={therapyRoomList?.data || []}
            renderCard={(item) => (
              <InfoCard
                title={item?.[THERAPY_ROOM_FIELDS.NAME.name]}
                description={item?.[THERAPY_ROOM_FIELDS.DESCRIPTION.name]}
                showDescription
                fields={[
                  {
                    label: 'Capacity',
                    value: item?.[THERAPY_ROOM_FIELDS.CAPACITY.name],
                  },
                ]}
                actions={[
                  {
                    icon: pencilEdit,
                    onClick: () =>
                      handleNavigateAddUpdate(
                        'update',
                        item?.[THERAPY_ROOM_FIELDS.ID.name],
                      ),
                  },
                  {
                    icon: archive,
                    onClick: () =>
                      openArchiveModal(
                        item?.[THERAPY_ROOM_FIELDS.ID.name] ?? '',
                        item?.[THERAPY_ROOM_FIELDS.IS_ARCHIVED.name] ?? false,
                      ),
                  },
                ]}
              />
            )}
          />

          <Pagination
            currentPage={query.page}
            totalPages={therapyRoomList?.pagination?.totalPages || 10}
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
        text={`Are you sure you want to ${archiveData?.isArchived ? 'unarchive' : 'archive'} this therapy?`}
        title={` ${archiveData?.isArchived ? 'Unarchive' : 'Archive'} therapy`}
        showCloseIcon={false}
        confirmText="Yes"
        cancelText="No"
      />
    </div>
  )
}

export default TherapyRoomsListPage
