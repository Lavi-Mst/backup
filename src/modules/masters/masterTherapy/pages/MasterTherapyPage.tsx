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
import {
  archiveUnarchiveTherapyThunk,
  getAllTherapiesThunk,
} from '../features/masterTherapy.thunk'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { useArchiveAction } from '@/shared/hooks/useArchiveAction'
import { useEffect } from 'react'
import { encryptId } from '@/shared/utils/crypto'
import type { TherapyListI } from '../types/therapy.type'
import NoData from '@/shared/ui/noData/NoData'
import { ROUTES } from '@/routes/route.constant'

const filterOptions = [
  { label: 'Active', value: 'active', group: 'status' },
  { label: 'Inactive', value: 'inactive', group: 'status' },
  { label: 'Archive', value: 'archive', group: 'archive' },
  { label: 'UnArchive', value: 'unarchive', group: 'archive' },
]

const MasterTherapyPage = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { query, setSearch, setFilters, setLimit, setPage } = useTableQuery()
  const debouncedSearch = useDebounce(query.search, 500)
  const { loading, hasFetched, therapyList } =
    useAppSelector((state) => state.masterTherapy) || {}

  const getTherapies = async () => {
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
      getAllTherapiesThunk({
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
      archiveThunk: archiveUnarchiveTherapyThunk,
      onSuccess: getTherapies,
    })

  useEffect(() => {
    getTherapies()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, query.page, query.filters, query.limit])

  const columns: Column<TherapyListI>[] = [
    {
      header: 'Therapy Name',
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
              navigate(`${ROUTES.MASTERS.THERAPY.UPDATE.getPath(encryptId(row?.id))}`)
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
        title="Master Therapy"
        breadcrumbs={[
          { label: 'Masters' },
          { label: 'Master Therapy', href: ROUTES.MASTERS.THERAPY.LIST.path },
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
            onClick: () => navigate(ROUTES.MASTERS.THERAPY.ADD.path),
            // disabled: !hasAddAccess,
            icon: <Plus size={16} />,
          },
        ]}
      />
      {loading ? (
        <Loader />
      ) : hasFetched && !therapyList?.data?.length ? (
        <NoData
          logo={noData}
          name="Therapy"
          para="Create your first Therapy to start managing treatment programs."
          onClick={ROUTES.MASTERS.THERAPY.ADD.path}
        />
      ) : (
        <>
          <Table columns={columns} data={therapyList?.data || []} />
          <Box
            data={therapyList?.data || []}
            renderCard={(item) => (
              <InfoCard
                title={item?.name}
                description={item?.description}
                showDescription
                actions={[
                  {
                    icon: pencilEdit,
                    onClick: () =>
                      navigate(
                        `${ROUTES.MASTERS.THERAPY.UPDATE.getPath(encryptId(item?.id))}`,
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
            totalPages={therapyList?.pagination?.totalPages || 10}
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

export default MasterTherapyPage
