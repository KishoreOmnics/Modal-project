/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { DropdownMenu } from '@radix-ui/react-dropdown-menu';
import { RiCheckboxCircleFill } from '@remixicon/react';
import {
  ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  Row,
  RowSelectionState,
  SortingState,
  useReactTable,
} from '@tanstack/react-table';
import {
  Delete,
  DeleteIcon,
  Edit,
  EllipsisVertical,
  Plus,
  Search,
  Settings2,
  Trash,
  X,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';
import { toAbsoluteUrl } from '@/lib/helpers';
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';
import { Alert, AlertIcon, AlertTitle } from '@/components/ui/alert';
import { Badge, BadgeDot } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardHeading,
  CardTable,
  CardToolbar,
} from '@/components/ui/card';
import { ConfirmDeleteModal } from '@/components/ui/ConfirmDialog';
import { DataGrid, useDataGrid } from '@/components/ui/data-grid';
import { DataGridColumnHeader } from '@/components/ui/data-grid-column-header';
import { DataGridColumnVisibility } from '@/components/ui/data-grid-column-visibility';
import {
  DataGridTable,
  DataGridTableRowSelect,
  DataGridTableRowSelectAll,
} from '@/components/ui/data-grid-table';
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { AddUserModal } from './AddUser';

interface MemberData {
  avatar: string;
  name: string;
}

interface IData {
  id: string;
  member: MemberData;
  email: string;
  status: 'Active' | 'InActive';
  twoFA: 'Enabled' | 'Disabled';
  role: string;
  joined: string;
}

const data: IData[] = [
  {
    id: '1',
    member: { avatar: '300-1.png', name: 'Ava Thompson' },
    email: 'ava.thompson@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'Admin',
    joined: '10 days ago',
  },
  {
    id: '2',
    member: { avatar: '300-2.png', name: 'Liam Parker' },
    email: 'liam.parker@example.com',
    status: 'Active',
    twoFA: 'Disabled',
    role: 'User',
    joined: '8 days ago',
  },
  {
    id: '3',
    member: { avatar: '300-3.png', name: 'Olivia Reed' },
    email: 'olivia.reed@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '12 days ago',
  },
  {
    id: '4',
    member: { avatar: '300-4.png', name: 'Ethan Rivera' },
    email: 'ethan.rivera@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'Admin',
    joined: '20 days ago',
  },
  {
    id: '5',
    member: { avatar: '300-5.png', name: 'Sophia James' },
    email: 'sophia.james@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'Admin',
    joined: '1 Month ago',
  },
  {
    id: '6',
    member: { avatar: '300-6.png', name: 'Noah Bennett' },
    email: 'noah.bennett@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'Admin',
    joined: '7 days ago',
  },
  {
    id: '7',
    member: { avatar: '300-7.png', name: 'Mia Scott' },
    email: 'mia.scott@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '8',
    member: { avatar: '300-8.png', name: 'Lucas Turner' },
    email: 'lucas.turner@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '9',
    member: { avatar: '300-9.png', name: 'Amelia Ward' },
    email: 'amelia.ward@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '10',
    member: { avatar: '300-10.png', name: 'Elijah Brooks' },
    email: 'elijah.brooks@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '11',
    member: { avatar: '300-11.png', name: 'Isabella Gray' },
    email: 'isabella.gray@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '12',
    member: { avatar: '300-12.png', name: 'James Hall' },
    email: 'james.hall@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '13',
    member: { avatar: '300-13.png', name: 'Charlotte Lopez' },
    email: 'charlotte.lopez@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '14',
    member: { avatar: '300-14.png', name: 'Benjamin Perez' },
    email: 'benjamin.perez@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '15',
    member: { avatar: '300-15.png', name: 'Harper Evans' },
    email: 'harper.evans@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '16',
    member: { avatar: '300-16.png', name: 'Henry Foster' },
    email: 'henry.foster@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '17',
    member: { avatar: '300-17.png', name: 'Ella Jenkins' },
    email: 'ella.jenkins@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '18',
    member: { avatar: '300-18.png', name: 'Sebastian Collins' },
    email: 'sebastian.collins@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '19',
    member: { avatar: '300-19.png', name: 'Avery Nguyen' },
    email: 'avery.nguyen@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '20',
    member: { avatar: '300-20.png', name: 'Jack Murphy' },
    email: 'jack.murphy@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '21',
    member: { avatar: '300-21.png', name: 'Scarlett Price' },
    email: 'scarlett.price@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '22',
    member: { avatar: '300-22.png', name: 'Wyatt Rivera' },
    email: 'wyatt.rivera@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '23',
    member: { avatar: '300-23.png', name: 'Luna Bailey' },
    email: 'luna.bailey@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '24',
    member: { avatar: '300-24.png', name: 'Grayson Adams' },
    email: 'grayson.adams@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '25',
    member: { avatar: '300-25.png', name: 'Zoey Baker' },
    email: 'zoey.baker@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '26',
    member: { avatar: '300-26.png', name: 'Leo Bell' },
    email: 'leo.bell@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '27',
    member: { avatar: '300-27.png', name: 'Grace Torres' },
    email: 'grace.torres@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '28',
    member: { avatar: '300-28.png', name: 'Caleb Ramirez' },
    email: 'caleb.ramirez@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '29',
    member: { avatar: '300-29.png', name: 'Violet King' },
    email: 'violet.king@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '30',
    member: { avatar: '300-30.png', name: 'Julian Scott' },
    email: 'julian.scott@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '31',
    member: { avatar: '300-31.png', name: 'Hazel Cooper' },
    email: 'hazel.cooper@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '32',
    member: { avatar: '300-32.png', name: 'Mason Rogers' },
    email: 'mason.rogers@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '33',
    member: { avatar: '300-33.png', name: 'Chloe Bryant' },
    email: 'chloe.bryant@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '34',
    member: { avatar: '300-34.png', name: 'Oliver Hughes' },
    email: 'oliver.hughes@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '35',
    member: { avatar: '300-35.png', name: 'Aria Diaz' },
    email: 'aria.diaz@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '36',
    member: { avatar: '300-36.png', name: 'Daniel Torres' },
    email: 'daniel.torres@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '37',
    member: { avatar: '300-37.png', name: 'Layla Jenkins' },
    email: 'layla.jenkins@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '38',
    member: { avatar: '300-38.png', name: 'Logan Carter' },
    email: 'logan.carter@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '39',
    member: { avatar: '300-39.png', name: 'Lily Morgan' },
    email: 'lily.morgan@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '40',
    member: { avatar: '300-40.png', name: 'Matthew Reed' },
    email: 'matthew.reed@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '41',
    member: { avatar: '300-41.png', name: 'Zoey Brooks' },
    email: 'zoey.brooks@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '42',
    member: { avatar: '300-42.png', name: 'Nathan Gray' },
    email: 'nathan.gray@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '43',
    member: { avatar: '300-43.png', name: 'Sofia Hall' },
    email: 'sofia.hall@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '44',
    member: { avatar: '300-44.png', name: 'Eli Mitchell' },
    email: 'eli.mitchell@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '45',
    member: { avatar: '300-45.png', name: 'Nora Diaz' },
    email: 'nora.diaz@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '46',
    member: { avatar: '300-46.png', name: 'Leo Rivera' },
    email: 'leo.rivera@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '47',
    member: { avatar: '300-47.png', name: 'Abigail Flores' },
    email: 'abigail.flores@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '48',
    member: { avatar: '300-48.png', name: 'Owen Cooper' },
    email: 'owen.cooper@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '49',
    member: { avatar: '300-49.png', name: 'Ellie Hughes' },
    email: 'ellie.hughes@example.com',
    status: 'Active',
    twoFA: 'Enabled',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '50',
    member: { avatar: '300-50.png', name: 'William Butler' },
    email: 'william.butler@example.com',
    status: 'InActive',
    twoFA: 'Disabled',
    role: 'User',
    joined: '2 days ago',
  },
];

function ActionsCell({ row }: { row: Row<IData> }) {
  const { copyToClipboard } = useCopyToClipboard();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const navigate = useNavigate();
  const handleCopyId = () => {
    copyToClipboard(String(row.original.id));
    const message = `Member ID successfully copied: ${row.original.id}`;
    toast.custom(
      (t) => (
        <Alert
          variant="mono"
          icon="success"
          close={false}
          onClose={() => toast.dismiss(t)}
        >
          <AlertIcon>
            <RiCheckboxCircleFill />
          </AlertIcon>
          <AlertTitle>{message}</AlertTitle>
        </Alert>
      ),
      {
        position: 'top-right',
      },
    );
  };

  const handleDelete = () => {
    setConfirmOpen(false);
    const userId = row.original.id;
    console.log('Deleting user:', userId);
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="size-5" mode="icon" variant="ghost">
            <EllipsisVertical />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="bottom" align="end">
          <DropdownMenuItem
            className="cursor-pointer"
            onClick={() => {
              navigate('/user-profile');
            }}
          >
            <Edit />
            Edit
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="cursor-pointer"
            variant="destructive"
            onClick={() => setConfirmOpen(true)}
          >
            <Trash />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Confirmation Dialog */}
      <ConfirmDeleteModal
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        onConfirm={handleDelete}
      />
    </>
  );
}

const Members = () => {
  // const [pagination, setPagination] = useState<PaginationState>({
  //   pageIndex: 0,
  //   pageSize: 5,
  // });

  const [sorting, setSorting] = useState<SortingState>([
    { id: 'joined', desc: true },
  ]);
  const [selected2FA, setSelected2FA] = useState<string[]>([]);

  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const twoFACounts = useMemo(() => {
    return data.reduce(
      (acc, item) => {
        acc[item.twoFA] = (acc[item.twoFA] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );
  }, [data]);

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchesStatus =
        !selectedStatuses?.length || selectedStatuses.includes(item.status);
      const matches2FA =
        !selected2FA?.length || selected2FA.includes(item.twoFA);

      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        item.member.name.toLowerCase().includes(searchLower) ||
        item.email.toLowerCase().includes(searchLower) ||
        item.role.toLowerCase().includes(searchLower);

      return matchesStatus && matches2FA && matchesSearch;
    });
  }, [searchQuery, selectedStatuses, selected2FA]);

  const statusCounts = useMemo(() => {
    return data.reduce(
      (acc, item) => {
        acc[item.status] = (acc[item.status] || 0) + 1;
        2;
        return acc;
      },
      {} as Record<string, number>,
    );
  }, []);

  const handleStatusChange = (checked: boolean, value: string) => {
    setSelectedStatuses((prev = []) =>
      checked ? [...prev, value] : prev.filter((v) => v !== value),
    );
  };

  const handle2FAChange = (checked: boolean, value: string) => {
    setSelected2FA((prev = []) =>
      checked ? [...prev, value] : prev.filter((v) => v !== value),
    );
  };

  const columns = useMemo<ColumnDef<IData>[]>(
    () => [
      //add here column
      {
        accessorKey: 'id',
        accessorFn: (row) => row.id,
        header: () => <DataGridTableRowSelectAll />,
        cell: ({ row }) => <DataGridTableRowSelect row={row} />,
        enableSorting: false,
        enableHiding: false,
        enableResizing: false,
        size: 51,
        meta: {
          cellClassName: '',
        },
      },
      {
        id: 'member',
        accessorFn: (row) => row.member,
        header: ({ column }) => (
          <DataGridColumnHeader
            title="Name"
            column={column}
            isFilterDisabled={table?.getRowCount() === 0 ? true : false}
          />
        ),
        cell: ({ row }) => (
          <div className="flex items-center gap-2.5">
            <div className="shrink-0">
              <img
                src={toAbsoluteUrl(
                  `/media/avatars/${row.original.member.avatar}`,
                )}
                className="h-9 w-9 rounded-full"
                alt={row.original.member.name}
              />
            </div>
            <div className="flex flex-col">
              <Link
                to="#"
                className="font-medium text-sm text-mono hover:text-primary leading-none"
              >
                {row.original.member.name}
              </Link>
            </div>
          </div>
        ),
        enableSorting: true,

        size: 220,
        meta: { cellClassName: '' },
      },

      {
        id: 'Email',
        accessorFn: (row) => row.email,
        header: ({ column }) => (
          <DataGridColumnHeader
            title="Email"
            column={column}
            isFilterDisabled={table?.getRowCount() === 0 ? true : false}
          />
        ),
        cell: ({ row }) => (
          <span className="text-foreground font-normal text-sm">
            {row.original.email}
          </span>
        ),
        enableSorting: true,
        size: 200,
        meta: { cellClassName: '' },
      },
      {
        id: 'role',
        accessorFn: (row) => row.role,
        header: ({ column }) => (
          <DataGridColumnHeader
            title="Role"
            column={column}
            addFilter={true}
            filterOptions={['Admin', 'User']}
            isFilterDisabled={table?.getRowCount() === 0 ? true : false}
          />
        ),
        cell: ({ row }) => (
          <span className="text-sm text-foreground font-normal">
            {row.original.role}
          </span>
        ),
        enableColumnFilter: true,
        filterFn: (row, columnId, filterValues) => {
          if (!filterValues || filterValues.length === 0) return false;
          return filterValues.includes(row.getValue(columnId));
        },
        size: 120,
      },
      {
        id: 'twoFA',
        accessorFn: (row) => row.twoFA,
        header: ({ column }) => (
          <DataGridColumnHeader
            title="2FA"
            column={column}
            addFilter={true}
            filterOptions={['Enabled', 'Disabled']}
            isFilterDisabled={table?.getRowCount() === 0 ? true : false}
          />
        ),
        cell: ({ row }) => (
          <Badge
            size="lg"
            variant={row.original.twoFA === 'Enabled' ? 'success' : 'warning'}
            appearance="light"
          >
            {row.original.twoFA}
          </Badge>
        ),
        enableColumnFilter: true,
        filterFn: (row, columnId, filterValues) => {
          if (!filterValues || filterValues.length === 0) return false;
          return filterValues.includes(row.getValue(columnId));
        },
        size: 110,
      },

      {
        id: 'status',
        accessorFn: (row) => row.status,
        header: ({ column }) => (
          <DataGridColumnHeader
            title="Status"
            column={column}
            addFilter={true}
            filterOptions={['Active', 'InActive']}
            isFilterDisabled={table?.getRowCount() === 0 ? true : false}
          />
        ),
        cell: ({ row }) => (
          <Badge
            size="lg"
            variant={
              row.original.status === 'Active' ? 'success' : 'destructive'
            }
            appearance="light"
          >
            <BadgeDot />
            {row.original.status}
          </Badge>
        ),
        enableColumnFilter: true,
        filterFn: (row, columnId, filterValues) => {
          if (!filterValues || filterValues.length === 0) return false;
          return filterValues.includes(row.getValue(columnId));
        },
        size: 120,
      },

      {
        id: 'joined',
        accessorFn: (row) => row.joined,
        header: ({ column }) => (
          <DataGridColumnHeader
            title="Joined"
            column={column}
            isFilterDisabled={table?.getRowCount() === 0 ? true : false}
          />
        ),
        cell: ({ row }) => (
          <span className="text-secondary-foreground font-normal text-sm">
            {row.original.joined}
          </span>
        ),
        enableSorting: true,
        size: 130,
        meta: { cellClassName: '' },
      },

      {
        id: 'actions',
        header: '',
        cell: ({ row }) => {
          return (
            <div className="flex justify-center">
              <ActionsCell row={row} />
            </div>
          );
        },
        enableSorting: false,
        size: 60,
        meta: { headerClassName: '' },
      },
    ],
    [],
  );

  const table = useReactTable({
    columns,
    data: filteredData,
    // pageCount: Math.ceil((filteredData?.length || 0) / pagination.pageSize),
    getRowId: (row: IData) => String(row.id),
    state: {
      // pagination,
      sorting,
      rowSelection,
    },
    columnResizeMode: 'onChange',
    // onPaginationChange: setPagination,
    onSortingChange: setSorting,
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    // getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  // const [selectedRows, setSelectedRows] = useState<any>([]);
  const ALL_STATUS = ['Active', 'InActive'];
  const ALL_ROLES = ['User', 'Admin'];
  const ALL_2FA = ['Enabled', 'Disabled'];

  const statusFilter =
    (table.getColumn('status')?.getFilterValue() as string[]) ?? ALL_STATUS;
  const roleFilter =
    (table.getColumn('role')?.getFilterValue() as string[]) ?? ALL_ROLES;
  const twoFAFilter =
    (table.getColumn('twoFA')?.getFilterValue() as string[]) ?? ALL_2FA;

  const showStatusChip = statusFilter.length !== ALL_STATUS.length;
  const showRoleChip = roleFilter.length !== ALL_ROLES.length;
  const showTwoFAChip = twoFAFilter.length !== ALL_2FA.length;
  // tools section
  const Toolbar = () => {
    const { table } = useDataGrid();
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [isAddUserModalOpen, setIsAddUserModal] = useState(false);
    const selectedRows = table
      .getSelectedRowModel()
      .rows.map((r) => r.original);
    console.log('Currently selected:', selectedRows);

    const handleCloseAddUserModal = () => {
      setIsAddUserModal(false);
    };
    const handleDelete = () => {
      setConfirmOpen(false);
    };
    useEffect(() => {
      const selected = table.getSelectedRowModel().rows.map((r) => r.original);
      console.log('Selection updated:', selected);
    }, [rowSelection]);

    const clearStatusFilter = () =>
      table.getColumn('status')?.setFilterValue(ALL_STATUS);
    const clearRoleFilter = () =>
      table.getColumn('role')?.setFilterValue(ALL_ROLES);
    const clearTwoFAFilter = () =>
      table.getColumn('twoFA')?.setFilterValue(ALL_2FA);
    console.log('values:', showStatusChip, showRoleChip, showTwoFAChip);
    return (
      <>
        {isAddUserModalOpen && (
          <AddUserModal
            open={isAddUserModalOpen}
            onOpenChange={handleCloseAddUserModal}
            onSubmit={() => {}}
          />
        )}
        <CardToolbar>
          <div className="flex flex-wrap items-center gap-2.5">
            {selectedRows.length > 0 && (
              <Button
                variant="destructive"
                onClick={() => setConfirmOpen(true)}
              >
                <Trash />
                {` Delete Selected (${selectedRows.length})`}
              </Button>
            )}
            {showStatusChip && (
              <Button variant="outline" onClick={clearStatusFilter}>
                Status
                <X className="w-4 h-4 text-muted-foreground" />
              </Button>
            )}

            {showRoleChip && (
              <Button variant="outline" onClick={clearRoleFilter}>
                Role
                <X className="w-4 h-4 text-muted-foreground" />
              </Button>
            )}

            {showTwoFAChip && (
              <Button variant="outline" onClick={clearTwoFAFilter}>
                2FA
                <X className="w-4 h-4 text-muted-foreground" />
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button onClick={() => setIsAddUserModal(true)}>
              <Plus />
              Add Member
            </Button>
          </div>

          <DataGridColumnVisibility
            table={table}
            trigger={
              <Button variant="outline">
                <Settings2 />
                Columns
              </Button>
            }
          />
        </CardToolbar>
        <ConfirmDeleteModal
          open={confirmOpen}
          onOpenChange={setConfirmOpen}
          onConfirm={handleDelete}
          title="Deleting"
          description="Are you sure you want to delete? This cannot be undone"
        />
      </>
    );
  };
  const handleRowClick = (row: IData) => {};

  // console.log('selected', selectedRows);
  // const handleRowSelection = (selectedRows: RowSelectionState) => {
  //   console.log('rows', selectedRows);
  //   const selectedRowIds = Object.keys(selectedRows).filter(
  //     (id) => selectedRows[id],
  //   );
  //   console.log('selectedIDs', selectedRowIds);
  //   setSelectedRows(selectedRowIds);
  // };

  return (
    <DataGrid
      table={table}
      onRowClick={handleRowClick}
      recordCount={filteredData?.length || 0}
      tableLayout={{
        columnsPinnable: true,
        columnsMovable: true,
        columnsVisibility: true,
        cellBorder: true,
      }}
    >
      <Card>
        <CardHeader>
          <CardHeading>
            <div className="flex items-center gap-2.5">
              <span className="text-md font-bold text-gray-700 mr-3">
                {table.getRowCount()}
              </span>
              <div className="relative">
                <Search className="size-4 text-muted-foreground absolute start-3 top-1/2 -translate-y-1/2" />
                <Input
                  placeholder="Search Members..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="ps-9 w-40"
                />
                {searchQuery.length > 0 && (
                  <Button
                    mode="icon"
                    variant="ghost"
                    className="absolute end-1.5 top-1/2 -translate-y-1/2 h-6 w-6"
                    onClick={() => setSearchQuery('')}
                  >
                    <X />
                  </Button>
                )}
              </div>

              {/* <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline">
                    <Filter />
                    Filters
                    {(selectedStatuses.length > 0 ||
                      selected2FA.length > 0) && (
                      <Badge size="sm" variant="outline">
                        {selectedStatuses.length + selected2FA.length}
                      </Badge>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-40 p-3" align="start">
                  <div className="space-y-3">
                    <div className="text-xs font-medium text-muted-foreground">
                      Filters
                    </div>

                    <div className="space-y-3">
                      <div className="text-sm font-medium text-muted-foreground">
                        Status
                      </div>
                      {Object.keys(statusCounts).map((status) => (
                        <div key={status} className="flex items-center gap-2.5">
                          <Checkbox
                            id={status}
                            checked={selectedStatuses.includes(status)}
                            onCheckedChange={(checked) =>
                              handleStatusChange(checked === true, status)
                            }
                          />
                          <Label
                            htmlFor={status}
                            className="grow flex items-center justify-between font-normal gap-1.5"
                          >
                            {status}
                            <span className="text-muted-foreground">
                              {statusCounts[status]}
                            </span>
                          </Label>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3">
                      <div className="text-sm font-medium text-muted-foreground">
                        2FA
                      </div>
                      {Object.keys(twoFACounts).map((value) => (
                        <div key={value} className="flex items-center gap-2.5">
                          <Checkbox
                            id={value}
                            checked={selected2FA.includes(value)}
                            onCheckedChange={(checked) =>
                              handle2FAChange(checked === true, value)
                            }
                          />
                          <Label
                            htmlFor={value}
                            className="grow flex items-center justify-between font-normal gap-1.5"
                          >
                            {value}
                            <span className="text-muted-foreground">
                              {twoFACounts[value]}
                            </span>
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </PopoverContent>
              </Popover> */}
            </div>
          </CardHeading>
          <Toolbar />
        </CardHeader>
        <CardTable>
          <ScrollArea className="grid-table-height">
            <DataGridTable />

            <ScrollBar orientation="vertical" />
          </ScrollArea>
        </CardTable>
        {/* <CardFooter>
          <DataGridPagination />
        </CardFooter> */}
      </Card>
    </DataGrid>
  );
};

export { Members };
