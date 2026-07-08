import { useEffect } from 'react'
import { archive, noData, pencilEdit } from '@/assets'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import {
  archiveUnarchiveTherapyThunk,
  getAllTherapiesThunk,
} from '../features/therapy.thunk'
import type { TherapyListI } from '../types/therapy.type'
import { ROUTES } from '@/routes/route.constant'
import { THERAPY_FIELDS } from '../constants/fields.constant'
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

const filterOptions = [
  { label: 'Active', value: 'active', group: 'status' },
  { label: 'Inactive', value: 'inactive', group: 'status' },
  { label: 'Archive', value: 'archive', group: 'archive' },
  { label: 'UnArchive', value: 'unarchive', group: 'archive' },
]

const TherapyListPage = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { query, setSearch, setFilters, setLimit, setPage } = useTableQuery()
  const debouncedSearch = useDebounce(query.search, 500)
  const { loading, hasFetched, therapyList } =
    useAppSelector((state) => state.masterTherapy) || {}

  const getTherapies = async () => {
    const isActive = getBooleanFilterValue(query.filters, 'active', 'inactive')
    const isArchived = getBooleanFilterValue(query.filters, 'archive', 'unarchive')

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
      header: THERAPY_FIELDS.NAME.label,
      accessor: THERAPY_FIELDS.NAME.name,
      sortable: true,
      render: (row) => <p className="text-black m-0">{row[THERAPY_FIELDS.NAME.name]}</p>,
    },
    {
      header: THERAPY_FIELDS.DESCRIPTION.label,
      accessor: THERAPY_FIELDS.DESCRIPTION.name,
      render: (row) => <TooltipText text={row[THERAPY_FIELDS.DESCRIPTION.name]} />,
    },
    {
      header: 'Action',
      accessor: THERAPY_FIELDS.ID.name,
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
              navigate(
                `${ROUTES.MASTERS.THERAPY.UPDATE.getPath(encryptId(row?.[THERAPY_FIELDS.ID.name]))}`,
              )
            }
          />
          <Button
            iconOnly
            size="sm"
            className="w-0 h-0"
            icon={archive}
            onClick={() => {
              openArchiveModal(
                row[THERAPY_FIELDS.ID.name],
                row?.[THERAPY_FIELDS.IS_ARCHIVED.name],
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
                title={item?.[THERAPY_FIELDS.NAME.name]}
                description={item?.[THERAPY_FIELDS.DESCRIPTION.name]}
                showDescription
                actions={[
                  {
                    icon: pencilEdit,
                    onClick: () =>
                      navigate(
                        `${ROUTES.MASTERS.THERAPY.UPDATE.getPath(encryptId(item?.[THERAPY_FIELDS.ID.name]))}`,
                      ),
                  },
                  {
                    icon: archive,
                    onClick: () =>
                      openArchiveModal(
                        item?.[THERAPY_FIELDS.ID.name],
                        item?.[THERAPY_FIELDS.IS_ARCHIVED.name],
                      ),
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

export default TherapyListPage
