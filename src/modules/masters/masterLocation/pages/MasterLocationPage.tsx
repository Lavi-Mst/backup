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
import { Building2, MapPin, Plus } from 'lucide-react'
import ConfirmationModal from '@/shared/ui/modal/ConfirmationModal'
import { useOpen } from '@/shared/hooks/useOpen'
import TooltipText from '@/shared/components/tooltip/TooltipText'

interface LocationI {
  id: number
  locationName: string
  description: string
  facilityId: string
  address: string
}

const filterOptions = [
  { label: 'Active', value: 'active', group: 'status' },
  { label: 'Inactive', value: 'inactive', group: 'status' },
  { label: 'Archive', value: 'archive' },
]

const locations: LocationI[] = [
  {
    id: 1,
    locationName: 'Downtown Medical Center',
    description: 'Multi-speciality healthcare facility with emergency services.',
    facilityId: 'Hospital',
    address: '221B Baker Street, New York, USA',
  },
  {
    id: 2,
    locationName: 'Green Valley Residency',
    description: 'Premium residential apartments with modern amenities.',
    facilityId: 'Residential',
    address: '45 Palm Avenue, California, USA',
  },
  {
    id: 3,
    locationName: 'Tech Park Hub',
    description: 'Corporate office space for IT and startup companies.',
    facilityId: 'Commercial',
    address: 'Sector 18, Noida, India',
  },
  {
    id: 4,
    locationName: 'Sunrise Shopping Mall',
    description: 'Large shopping complex with entertainment zone.',
    facilityId: 'Retail',
    address: 'MG Road, Bengaluru, India',
  },
  {
    id: 5,
    locationName: 'Blue Ocean Resort',
    description: 'Luxury beachfront resort with spa and dining.',
    facilityId: 'Hospitality',
    address: 'Goa Beach Road, Goa, India',
  },
<<<<<<< HEAD
  {
    id: 1,
    locationName: 'Downtown Medical Center',
    description: 'Multi-speciality healthcare facility with emergency services.',
    facilityId: 'Hospital',
    address: '221B Baker Street, New York, USA',
  },
  {
    id: 2,
    locationName: 'Green Valley Residency',
    description: 'Premium residential apartments with modern amenities.',
    facilityId: 'Residential',
    address: '45 Palm Avenue, California, USA',
  },
  {
    id: 3,
    locationName: 'Tech Park Hub',
    description: 'Corporate office space for IT and startup companies.',
    facilityId: 'Commercial',
    address: 'Sector 18, Noida, India',
  },
  {
    id: 4,
    locationName: 'Sunrise Shopping Mall',
    description: 'Large shopping complex with entertainment zone.',
    facilityId: 'Retail',
    address: 'MG Road, Bengaluru, India',
  },
  {
    id: 5,
    locationName: 'Blue Ocean Resort',
    description: 'Luxury beachfront resort with spa and dining.',
    facilityId: 'Hospitality',
    address: 'Goa Beach Road, Goa, India',
  },
  {
    id: 1,
    locationName: 'Downtown Medical Center',
    description: 'Multi-speciality healthcare facility with emergency services.',
    facilityId: 'Hospital',
    address: '221B Baker Street, New York, USA',
  },
  {
    id: 2,
    locationName: 'Green Valley Residency',
    description: 'Premium residential apartments with modern amenities.',
    facilityId: 'Residential',
    address: '45 Palm Avenue, California, USA',
  },
  {
    id: 3,
    locationName: 'Tech Park Hub',
    description: 'Corporate office space for IT and startup companies.',
    facilityId: 'Commercial',
    address: 'Sector 18, Noida, India',
  },
  {
    id: 4,
    locationName: 'Sunrise Shopping Mall',
    description: 'Large shopping complex with entertainment zone.',
    facilityId: 'Retail',
    address: 'MG Road, Bengaluru, India',
  },
  {
    id: 5,
    locationName: 'Blue Ocean Resort',
    description: 'Luxury beachfront resort with spa and dining.',
    facilityId: 'Hospitality',
    address: 'Goa Beach Road, Goa, India',
  },
=======
>>>>>>> bf9cddae9702721f0eba13d6b3ec3288b45be337
]

const MasterLocationPage = () => {
  const navigate = useNavigate()
  const { query, setSearch, setFilters, setLimit, setPage } = useTableQuery()
  const { loading, hasFetched, locationList } =
    useAppSelector((state) => state.masterLocation) || {}

  const {
    isOpen: isConfirmationModalOpen,
    openModal: openConfirmationModal,
    closeModal: closeConfirmationModal,
  } = useOpen()

  const columns: Column<LocationI>[] = [
    {
      header: 'Location Name',
      accessor: 'locationName',
      sortable: true,
      render: (row) => <p className="text-black m-0">{row.locationName}</p>,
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
      accessor: 'address',
      render: (row) => <TooltipText text={row.address} />,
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
          <Table columns={columns} data={locations} />
          <Box
            data={locations}
            renderCard={(item) => (
              <InfoCard
                title={item.locationName}
                description={item.description}
                fields={[
                  {
                    value: item.facilityId,
                    icon: <Building2 size={16} />,
                  },
                  {
                    value: item.address,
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
            totalPages={locationList?.pagination?.totalPages || 10}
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
