import { useNavigate } from 'react-router-dom'
import { archive, noData, pencilEdit } from '@/assets'
import PageHeader from '@/shared/components/pageHeader/PageHeader'
import { useTableQuery } from '@/shared/hooks/useTableQuery'
import Box from '@/shared/ui/card/Box'
import Button from '@/shared/ui/button/Button'
import Loader from '@/shared/ui/loader/Loader'
import Pagination from '@/shared/ui/pagination/Pagination'
import Table from '@/shared/ui/table/Table'
import type { Column } from '@/shared/ui/table/table.types'
import { useAppDispatch, useAppSelector } from '@/shared/hooks/hook'
import InfoCard from '@/shared/ui/card/InfoCard'
import { Plus } from 'lucide-react'
import ConfirmationModal from '@/shared/ui/modal/ConfirmationModal'
import TooltipText from '@/shared/components/tooltip/TooltipText'
import {
  archiveUnarchiveTherapyRoomThunk,
  getAllTherapiesRoomThunk,
} from '../features/masterTherapyRooms.thunk'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { useArchiveAction } from '@/shared/hooks/useArchiveAction'
import { useEffect } from 'react'
import { encryptId } from '@/shared/utils/crypto'
import type { TherapyRoomsI } from '../types/therapyRooms.type'
import { filterOptions, NoDataContent } from '../constants/constant'
import { getBooleanFilterValue } from '@/shared/utils/filter'
import NoData from '@/shared/ui/noData/NoData'
import { ROUTES } from '@/routes/route.constant'

const MasterTherapyRoomsPage = () => {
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

  const columns: Column<TherapyRoomsI>[] = [
    {
      header: 'Room Name',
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
      header: 'Room Capacity',
      accessor: 'capacity',
      render: (row) => <TooltipText text={row?.capacity} />,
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

  const handleNavigateAddUpdate = (mode: 'add' | 'update' = 'add', id?: string) => {
    if (mode === 'add') {
      navigate(ROUTES.MASTERS.THERAPY_ROOMS.ADD.path)
    } else {
      navigate(`${ROUTES.MASTERS.THERAPY_ROOMS.UPDATE.getPath(encryptId(id || ''))}`)
    }
  }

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
                title={item?.name}
                description={item?.description}
                showDescription
                fields={[
                  {
                    label: 'Capacity',
                    value: item?.capacity,
                  },
                ]}
                actions={[
                  {
                    icon: pencilEdit,
                    onClick: () => handleNavigateAddUpdate('update', item?.id),
                  },
                  {
                    icon: archive,
                    onClick: () =>
                      openArchiveModal(item?.id ?? '', item.isArchived ?? false),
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

export default MasterTherapyRoomsPage
