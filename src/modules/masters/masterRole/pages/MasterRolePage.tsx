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
import { archiveUnarchiveRoleThunk, getAllRoles } from '../features/masterRole.thunk'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { useArchiveAction } from '@/shared/hooks/useArchiveAction'
import { useEffect } from 'react'
import { encryptId } from '@/shared/utils/crypto'
import type { RolesI } from '../types/role.type'
import clsx from 'clsx'
import NoData from '@/shared/ui/noData/NoData'
import { ROLE_FIELDS } from '../constants/fields.constant'
import { ROUTES } from '@/routes/route.constant'
const filterOptions = [
  { label: 'Active', value: 'active', group: 'status' },
  { label: 'Inactive', value: 'inactive', group: 'status' },
  { label: 'Archive', value: 'archive', group: 'archive' },
  { label: 'UnArchive', value: 'unarchive', group: 'archive' },
]

const MasterRolePage = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { query, setSearch, setFilters, setLimit, setPage } = useTableQuery()
  const debouncedSearch = useDebounce(query.search, 500)
  const { loading, hasFetched, roleList } =
    useAppSelector((state) => state.masterRole) || {}

  const getRoles = async () => {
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
      getAllRoles({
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
      archiveThunk: archiveUnarchiveRoleThunk,
      onSuccess: getRoles,
    })

  useEffect(() => {
    getRoles()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, query.page, query.filters, query.limit])

  const columns: Column<RolesI>[] = [
    {
      header: 'Room Name',
      accessor: 'name',
      sortable: true,
      render: (row) => <p className="text-black m-0">{row[ROLE_FIELDS.NAME.name]}</p>,
    },
    {
      header: 'Description',
      accessor: 'description',
      render: (row) => <TooltipText text={row[ROLE_FIELDS.DESCRIPTION.name]} />,
    },
    {
      header: 'Status',
      accessor: 'isActive',
      render: (row) => (
        <span
          className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
            row?.[ROLE_FIELDS.IS_ACTIVE.name]
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {row?.[ROLE_FIELDS.IS_ACTIVE.name] ? 'Active' : 'Inactive'}
        </span>
      ),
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
            onClick={() => handleNavigateAddUpdate('update', row?.[ROLE_FIELDS.ID.name])}
          />
          <Button
            iconOnly
            size="sm"
            className="w-0 h-0"
            icon={archive}
            onClick={() => {
              openArchiveModal(
                row?.[ROLE_FIELDS.ID.name] || '',
                row?.[ROLE_FIELDS.ARCHIVED.name] || false,
              )
            }}
          />
        </div>
      ),
    },
  ]

  const handleNavigateAddUpdate = (mode: 'add' | 'update' = 'add', id?: string) => {
    if (mode === 'add') {
      navigate(ROUTES.MASTERS.ROLE.ADD.path)
    } else {
      navigate(`${ROUTES.MASTERS.ROLE.UPDATE.getPath(encryptId(id || ''))}`)
    }
  }

  return (
    <div className="min-h-[87vh]  flex flex-col">
      <PageHeader
        title="Master Role"
        breadcrumbs={[
          { label: 'Masters' },
          { label: 'Master Role', href: ROUTES.MASTERS.ROLE.LIST.path },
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
            label: 'Add Role',
            onClick: () => handleNavigateAddUpdate(),
            // disabled: !hasAddAccess,
            icon: <Plus size={16} />,
          },
        ]}
      />

      {loading ? (
        <Loader />
      ) : hasFetched && !roleList?.roles?.length ? (
        <NoData
          logo={noData}
          name="Role"
          para="Create your first role to start managing role permission."
          onClick={ROUTES.MASTERS.ROLE.ADD.path}
        />
      ) : (
        <>
          <Table columns={columns} data={roleList?.roles || []} />
          <Box
            data={roleList?.roles || []}
            renderCard={(item) => (
              <InfoCard
                title={item?.[ROLE_FIELDS.NAME?.name]}
                description={item?.[ROLE_FIELDS.DESCRIPTION.name]}
                fields={[
                  {
                    value: (
                      <span
                        className={clsx(
                          'inline-flex items-center rounded-full px-2 py-1 text-xs font-medium',
                          item?.[ROLE_FIELDS.IS_ACTIVE.name]
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700',
                        )}
                      >
                        {item?.[ROLE_FIELDS.IS_ACTIVE.name] ? 'Active' : 'Inactive'}
                      </span>
                    ),
                  },
                ]}
                actions={[
                  {
                    icon: pencilEdit,
                    onClick: () =>
                      handleNavigateAddUpdate('update', item?.[ROLE_FIELDS.ID.name]),
                  },
                  {
                    icon: archive,
                    onClick: () =>
                      openArchiveModal(
                        item?.[ROLE_FIELDS.ID.name] || '',
                        item?.[ROLE_FIELDS.ARCHIVED.name] || false,
                      ),
                  },
                ]}
              />
            )}
          />

          <Pagination
            currentPage={query.page}
            totalPages={roleList?.pagination?.totalPages || 10}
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
        text={`Are you sure you want to ${archiveData?.isArchived ? 'unarchive' : 'archive'} this Role?`}
        title={` ${archiveData?.isArchived ? 'Unarchive' : 'Archive'} Role`}
        showCloseIcon={false}
        confirmText="Yes"
        cancelText="No"
      />
    </div>
  )
}

export default MasterRolePage
