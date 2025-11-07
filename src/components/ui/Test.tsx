import {
  useCallback,
  useEffect,
  useEffect,
  useMemo,
  useMemo,
  useState,
  useState,
} from 'react';
import { DropdownMenu, DropdownMenu } from '@radix-ui/react-dropdown-menu';
import { RiCheckboxCircleFill, RiCheckboxCircleFill } from '@remixicon/react';
import {
  ColumnDef,
  ColumnDef,
  getCoreRowModel,
  getCoreRowModel,
  getFilteredRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getSortedRowModel,
  PaginationState,
  Row,
  Row,
  RowSelectionState,
  RowSelectionState,
  SortingState,
  SortingState,
  useReactTable,
  useReactTable,
} from '@tanstack/react-table';
import {
  Delete,
  DeleteIcon,
  Edit,
  EllipsisVertical,
  EllipsisVertical,
  Filter,
  Search,
  Search,
  Settings2,
  Settings2,
  Trash,
  X,
  X,
} from 'lucide-react';
import { Link, Link, useNavigate, useNavigate } from 'react-router';
import { toast, toast } from 'sonner';
import { toAbsoluteUrl, toAbsoluteUrl } from '@/lib/helpers';
import {
  useCopyToClipboard,
  useCopyToClipboard,
} from '@/hooks/use-copy-to-clipboard';
import {
  Alert,
  Alert,
  AlertIcon,
  AlertIcon,
  AlertTitle,
  AlertTitle,
} from '@/components/ui/alert';
import { Badge, Badge, BadgeDot, BadgeDot } from '@/components/ui/badge';
import { Button, Button } from '@/components/ui/button';
import {
  Card,
  Card,
  CardFooter,
  CardHeader,
  CardHeader,
  CardHeading,
  CardHeading,
  CardTable,
  CardTable,
  CardToolbar,
  CardToolbar,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { ConfirmationDialog } from '@/components/ui/ConfirmationDialog';
import { ConfirmDeleteModal } from '@/components/ui/ConfirmDialog';
import {
  DataGrid,
  DataGrid,
  useDataGrid,
  useDataGrid,
} from '@/components/ui/data-grid';
import {
  DataGridColumnHeader,
  DataGridColumnHeader,
} from '@/components/ui/data-grid-column-header';
import {
  DataGridColumnVisibility,
  DataGridColumnVisibility,
} from '@/components/ui/data-grid-column-visibility';
import { DataGridPagination } from '@/components/ui/data-grid-pagination';
import {
  DataGridTable,
  DataGridTable,
  DataGridTableRowSelect,
  DataGridTableRowSelect,
  DataGridTableRowSelectAll,
  DataGridTableRowSelectAll,
} from '@/components/ui/data-grid-table';
import {
  DropdownMenuContent,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input, Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  ScrollArea,
  ScrollArea,
  ScrollBar,
  ScrollBar,
} from '@/components/ui/scroll-area';
import { Switch } from '@/components/ui/switch';
import { AddUserModal } from './AddUser';
import { AddUserModal } from './AddUserModal';
import { ConfirmDeleteModal } from './delete';

members;

('use client');

interface MemberData {
  avatar: string;
  name: string;
}

interface IData {
  id: string;
  member: MemberData;
  email: string;
  status: 'Active' | 'InActive';
  twoFA: 'Enable' | 'Disable';
  role: string;
  joined: string;
}

const data: IData[] = [
  {
    id: '1',
    member: { avatar: '300-3.png', name: 'Tyler Hero' },
    email: 'tyler.hero@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '2',
    member: { avatar: '300-4.png', name: 'Esther Howard' },
    email: 'esther.howard@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '3',
    member: { avatar: '300-5.png', name: 'Jacob Jones' },
    email: 'jacob.jones@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '4',
    member: { avatar: '300-6.png', name: 'Cody Fisher' },
    email: 'cody.fisher@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '5',
    member: { avatar: '300-7.png', name: 'Leslie Alexander' },
    email: 'leslie.alexander@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'Admin',
    joined: '2 days ago',
  },
  {
    id: '6',
    member: { avatar: '300-8.png', name: 'Brooklyn Simmons' },
    email: 'brooklyn.simmons@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'Admin',
    joined: '2 days ago',
  },
  {
    id: '7',
    member: { avatar: '300-9.png', name: 'Darlene Robertson' },
    email: 'darlene.robertson@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '8',
    member: { avatar: '300-10.png', name: 'Jerome Bell' },
    email: 'jerome.bell@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '9',
    member: { avatar: '300-11.png', name: 'Devon Lane' },
    email: 'devon.lane@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '10',
    member: { avatar: '300-12.png', name: 'Jane Cooper' },
    email: 'jane.cooper@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '11',
    member: { avatar: '300-13.png', name: 'Ronald Richards' },
    email: 'ronald.richards@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '12',
    member: { avatar: '300-14.png', name: 'Kathryn Murphy' },
    email: 'kathryn.murphy@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '13',
    member: { avatar: '300-15.png', name: 'Jacob Smith' },
    email: 'jacob.smith@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '14',
    member: { avatar: '300-16.png', name: 'Kristin Watson' },
    email: 'kristin.watson@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '15',
    member: { avatar: '300-17.png', name: 'Cameron Williamson' },
    email: 'cameron.williamson@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '16',
    member: { avatar: '300-18.png', name: 'Courtney Henry' },
    email: 'courtney.henry@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '17',
    member: { avatar: '300-19.png', name: 'Ralph Edwards' },
    email: 'ralph.edwards@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '18',
    member: { avatar: '300-20.png', name: 'Arlene McCoy' },
    email: 'arlene.mccoy@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '19',
    member: { avatar: '300-21.png', name: 'Theresa Webb' },
    email: 'theresa.webb@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '20',
    member: { avatar: '300-22.png', name: 'Guy Hawkins' },
    email: 'guy.hawkins@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '21',
    member: { avatar: '300-23.png', name: 'Floyd Miles' },
    email: 'floyd.miles@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '22',
    member: { avatar: '300-24.png', name: 'Ronald Richards' },
    email: 'ronald.richards@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '23',
    member: { avatar: '300-25.png', name: 'Kathryn Murphy' },
    email: 'kathryn.murphy@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '24',
    member: { avatar: '300-26.png', name: 'Jacob Smith' },
    email: 'jacob.smith@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '25',
    member: { avatar: '300-27.png', name: 'Kristin Watson' },
    email: 'kristin.watson@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '26',
    member: { avatar: '300-28.png', name: 'Cameron Williamson' },
    email: 'cameron.williamson@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '27',
    member: { avatar: '300-29.png', name: 'Courtney Henry' },
    email: 'courtney.henry@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '28',
    member: { avatar: '300-30.png', name: 'Ralph Edwards' },
    email: 'ralph.edwards@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '29',
    member: { avatar: '300-31.png', name: 'Arlene McCoy' },
    email: 'arlene.mccoy@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '30',
    member: { avatar: '300-32.png', name: 'Theresa Webb' },
    email: 'theresa.webb@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '31',
    member: { avatar: '300-33.png', name: 'Guy Hawkins' },
    email: 'guy.hawkins@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '32',
    member: { avatar: '300-3.png', name: 'Tyler Hero' },
    email: 'tyler.hero@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '33',
    member: { avatar: '300-4.png', name: 'Esther Howard' },
    email: 'esther.howard@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '34',
    member: { avatar: '300-5.png', name: 'Jacob Jones' },
    email: 'jacob.jones@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '35',
    member: { avatar: '300-6.png', name: 'Cody Fisher' },
    email: 'cody.fisher@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '36',
    member: { avatar: '300-7.png', name: 'Leslie Alexander' },
    email: 'leslie.alexander@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '37',
    member: { avatar: '300-8.png', name: 'Brooklyn Simmons' },
    email: 'brooklyn.simmons@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '38',
    member: { avatar: '300-9.png', name: 'Darlene Robertson' },
    email: 'darlene.robertson@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '39',
    member: { avatar: '300-10.png', name: 'Jerome Bell' },
    email: 'jerome.bell@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '40',
    member: { avatar: '300-11.png', name: 'Devon Lane' },
    email: 'devon.lane@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '41',
    member: { avatar: '300-12.png', name: 'Jane Cooper' },
    email: 'jane.cooper@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '42',
    member: { avatar: '300-13.png', name: 'Ronald Richards' },
    email: 'ronald.richards@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '43',
    member: { avatar: '300-14.png', name: 'Kathryn Murphy' },
    email: 'kathryn.murphy@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '44',
    member: { avatar: '300-15.png', name: 'Jacob Smith' },
    email: 'jacob.smith@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '45',
    member: { avatar: '300-16.png', name: 'Kristin Watson' },
    email: 'kristin.watson@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '46',
    member: { avatar: '300-17.png', name: 'Cameron Williamson' },
    email: 'cameron.williamson@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '47',
    member: { avatar: '300-18.png', name: 'Courtney Henry' },
    email: 'courtney.henry@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '48',
    member: { avatar: '300-19.png', name: 'Ralph Edwards' },
    email: 'ralph.edwards@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '49',
    member: { avatar: '300-20.png', name: 'Arlene McCoy' },
    email: 'arlene.mccoy@example.com',
    status: 'Active',
    twoFA: 'Enable',
    role: 'User',
    joined: '2 days ago',
  },
  {
    id: '50',
    member: { avatar: '300-21.png', name: 'Theresa Webb' },
    email: 'theresa.webb@example.com',
    status: 'InActive',
    twoFA: 'Disable',
    role: 'User',
    joined: '2 days ago',
  },
];

// const data: IData[] = [
//   {
//     id: '1',
//     member: {
//       avatar: '300-3.png',
//       name: 'Tyler Hero',
//       tasks: '26',
//     },
//     location: {
//       name: 'Estonia',
//       flag: 'estonia.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Current session',
//   },
//   {
//     id: '2',
//     member: {
//       avatar: '300-2.png',
//       name: 'Esther Howard',
//       tasks: '639',
//     },
//     location: {
//       name: 'Malaysia',
//       flag: 'malaysia.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '3',
//     member: {
//       avatar: '300-11.png',
//       name: 'Jacob Jones',
//       tasks: '125',
//     },
//     location: {
//       name: 'Ukraine',
//       flag: 'ukraine.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Today, 9:53 am',
//   },
//   {
//     id: '4',
//     member: {
//       avatar: '300-2.png',
//       name: 'Cody Fisher',
//       tasks: '81',
//     },
//     location: {
//       name: 'Canada',
//       flag: 'canada.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Current session',
//   },
//   {
//     id: '5',
//     member: {
//       avatar: '300-5.png',
//       name: 'Leslie Alexander',
//       tasks: '203',
//     },
//     location: {
//       name: 'India',
//       flag: 'india.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Month ago',
//   },
//   {
//     id: '6',
//     member: {
//       avatar: '300-6.png',
//       name: 'Brooklyn Simmons',
//       tasks: '45',
//     },
//     location: {
//       name: 'Spain',
//       flag: 'spain.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 3:45 pm',
//   },
//   {
//     id: '7',
//     member: {
//       avatar: '300-7.png',
//       name: 'Darlene Robertson',
//       tasks: '108',
//     },
//     location: {
//       name: 'Germany',
//       flag: 'germany.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: '2 days ago',
//   },
//   {
//     id: '8',
//     member: {
//       avatar: '300-8.png',
//       name: 'Jerome Bell',
//       tasks: '91',
//     },
//     location: {
//       name: 'France',
//       flag: 'france.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '9',
//     member: {
//       avatar: '300-9.png',
//       name: 'Devon Lane',
//       tasks: '56',
//     },
//     location: {
//       name: 'Japan',
//       flag: 'japan.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 11:00 am',
//   },
//   {
//     id: '10',
//     member: {
//       avatar: '300-10.png',
//       name: 'Jane Cooper',
//       tasks: '47',
//     },
//     location: {
//       name: 'South Korea',
//       flag: 'south-korea.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: '3 days ago',
//   },
//   {
//     id: '11',
//     member: {
//       avatar: '300-12.png',
//       name: 'Ronald Richards',
//       tasks: '64',
//     },
//     location: {
//       name: 'Brazil',
//       flag: 'brazil.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Month ago',
//   },
//   {
//     id: '12',
//     member: {
//       avatar: '300-13.png',
//       name: 'Kathryn Murphy',
//       tasks: '78',
//     },
//     location: {
//       name: 'United Kingdom',
//       flag: 'united-kingdom.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 10:30 am',
//   },
//   {
//     id: '13',
//     member: {
//       avatar: '300-14.png',
//       name: 'Jacob Smith',
//       tasks: '92',
//     },
//     location: {
//       name: 'Australia',
//       flag: 'australia.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '14',
//     member: {
//       avatar: '300-15.png',
//       name: 'Kristin Watson',
//       tasks: '102',
//     },
//     location: {
//       name: 'Italy',
//       flag: 'italy.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Today, 8:00 am',
//   },
//   {
//     id: '15',
//     member: {
//       avatar: '300-16.png',
//       name: 'Cameron Williamson',
//       tasks: '58',
//     },
//     location: {
//       name: 'Russia',
//       flag: 'russia.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: '2 days ago',
//   },
//   {
//     id: '16',
//     member: {
//       avatar: '300-17.png',
//       name: 'Courtney Henry',
//       tasks: '75',
//     },
//     location: {
//       name: 'India',
//       flag: 'india.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Month ago',
//   },
//   {
//     id: '17',
//     member: {
//       avatar: '300-18.png',
//       name: 'Ralph Edwards',
//       tasks: '109',
//     },
//     location: {
//       name: 'Spain',
//       flag: 'spain.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '18',
//     member: {
//       avatar: '300-19.png',
//       name: 'Arlene McCoy',
//       tasks: '84',
//     },
//     location: {
//       name: 'Canada',
//       flag: 'canada.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 1:00 pm',
//   },
//   {
//     id: '19',
//     member: {
//       avatar: '300-20.png',
//       name: 'Theresa Webb',
//       tasks: '56',
//     },
//     location: {
//       name: 'Malaysia',
//       flag: 'malaysia.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '20',
//     member: {
//       avatar: '300-21.png',
//       name: 'Guy Hawkins',
//       tasks: '68',
//     },
//     location: {
//       name: 'Estonia',
//       flag: 'estonia.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Today, 3:00 pm',
//   },
//   {
//     id: '21',
//     member: {
//       avatar: '300-22.png',
//       name: 'Floyd Miles',
//       tasks: '43',
//     },
//     location: {
//       name: 'Ukraine',
//       flag: 'ukraine.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 11:45 am',
//   },
//   {
//     id: '22',
//     member: {
//       avatar: '300-23.png',
//       name: 'Devon Lane',
//       tasks: '91',
//     },
//     location: {
//       name: 'India',
//       flag: 'india.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Month ago',
//   },
//   {
//     id: '23',
//     member: {
//       avatar: '300-24.png',
//       name: 'Ronald Richards',
//       tasks: '78',
//     },
//     location: {
//       name: 'France',
//       flag: 'france.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '24',
//     member: {
//       avatar: '300-25.png',
//       name: 'Kathryn Murphy',
//       tasks: '85',
//     },
//     location: {
//       name: 'Japan',
//       flag: 'japan.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 4:00 pm',
//   },
//   {
//     id: '25',
//     member: {
//       avatar: '300-26.png',
//       name: 'Jacob Smith',
//       tasks: '92',
//     },
//     location: {
//       name: 'South Korea',
//       flag: 'south-korea.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '26',
//     member: {
//       avatar: '300-27.png',
//       name: 'Kristin Watson',
//       tasks: '102',
//     },
//     location: {
//       name: 'Italy',
//       flag: 'italy.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Today, 8:00 am',
//   },
//   {
//     id: '27',
//     member: {
//       avatar: '300-28.png',
//       name: 'Cameron Williamson',
//       tasks: '58',
//     },
//     location: {
//       name: 'Russia',
//       flag: 'russia.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: '2 days ago',
//   },
//   {
//     id: '28',
//     member: {
//       avatar: '300-29.png',
//       name: 'Courtney Henry',
//       tasks: '75',
//     },
//     location: {
//       name: 'Spain',
//       flag: 'spain.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Month ago',
//   },
//   {
//     id: '29',
//     member: {
//       avatar: '300-30.png',
//       name: 'Ralph Edwards',
//       tasks: '109',
//     },
//     location: {
//       name: 'Canada',
//       flag: 'canada.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '30',
//     member: {
//       avatar: '300-31.png',
//       name: 'Arlene McCoy',
//       tasks: '84',
//     },
//     location: {
//       name: 'Malaysia',
//       flag: 'malaysia.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 1:00 pm',
//   },
//   {
//     id: '31',
//     member: {
//       avatar: '300-32.png',
//       name: 'Theresa Webb',
//       tasks: '56',
//     },
//     location: {
//       name: 'Estonia',
//       flag: 'estonia.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '32',
//     member: {
//       avatar: '300-33.png',
//       name: 'Guy Hawkins',
//       tasks: '68',
//     },
//     location: {
//       name: 'Ukraine',
//       flag: 'ukraine.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Today, 3:00 pm',
//   },
//   {
//     id: '33',
//     member: {
//       avatar: '300-34.png',
//       name: 'Floyd Miles',
//       tasks: '43',
//     },
//     location: {
//       name: 'India',
//       flag: 'india.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 11:45 am',
//   },
// ];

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
        position: 'top-center',
      },
    );
  };

  const handleDelete = () => {
    const userId = row.original.id;
    console.log('Deleting user:', userId);
  };

  // console.log(row)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="size-7" mode="icon" variant="ghost">
            <EllipsisVertical />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="bottom" align="end">
          <DropdownMenuItem
            onClick={() => {
              navigate(`/users/user-profile-edit/${row.id}`);
            }}
          >
            Edit
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onClick={() => setConfirmOpen(true)}
          >
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmDeleteModal
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        onConfirm={handleDelete}
        description={`Are you sure you want to delete user "${row.original.member.name}"? This action is irreversible.`}
      />

      {/* Confirmation Dialog
      <ConfirmationDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        message={`Are you sure you want to delete user "${row.original.member.name}"?`}
        onConfirm={handleDelete}
      /> */}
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
            title="Member"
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
                to={`/users/user-profile-edit/${row.id}`}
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
        id: 'email',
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
            shape="circle"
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
        id: 'twoFA',
        accessorFn: (row) => row.twoFA,
        header: ({ column }) => (
          <DataGridColumnHeader
            title="2FA"
            column={column}
            addFilter={true}
            filterOptions={['Enable', 'Disable']}
            isFilterDisabled={table?.getRowCount() === 0 ? true : false}
          />
        ),
        cell: ({ row }) => (
          <Badge
            size="lg"
            variant={row.original.twoFA === 'Enable' ? 'success' : 'warning'}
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

  const ALL_STATUS = ['Active', 'InActive'];
  const ALL_ROLES = ['User', 'Admin'];
  const ALL_2FA = ['Enable', 'Disable'];

  const statusFilter =
    (table.getColumn('status')?.getFilterValue() as string[]) ?? ALL_STATUS;
  const roleFilter =
    (table.getColumn('role')?.getFilterValue() as string[]) ?? ALL_ROLES;
  const twoFAFilter =
    (table.getColumn('twoFA')?.getFilterValue() as string[]) ?? ALL_2FA;

  const showStatusChip = statusFilter.length !== ALL_STATUS.length;
  const showRoleChip = roleFilter.length !== ALL_ROLES.length;
  const showTwoFAChip = twoFAFilter.length !== ALL_2FA.length;

  const Toolbar = () => {
    const { table } = useDataGrid();
    const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);

    const handleCloseAddUserModal = () => setIsAddUserModalOpen(false);

    const clearStatusFilter = () =>
      table.getColumn('status')?.setFilterValue(ALL_STATUS);
    const clearRoleFilter = () =>
      table.getColumn('role')?.setFilterValue(ALL_ROLES);
    const clearTwoFAFilter = () =>
      table.getColumn('twoFA')?.setFilterValue(ALL_2FA);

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

            <Button onClick={() => setIsAddUserModalOpen(true)}>
              Add User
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
      </>
    );
  };

  // const qr =
  //   '<svg xmlns=\"http://www.w3.org/2000/svg\" version=\"1.1\" width=\"192\" height=\"192\" viewBox=\"0 0 192 192\"><rect x=\"0\" y=\"0\" width=\"192\" height=\"192\" fill=\"#ffffff\"/><g transform=\"scale(4.683)\"><g transform=\"translate(0.000,0.000)\"><path fill-rule=\"evenodd\" d=\"M13 0L13 1L11 1L11 2L10 2L10 1L8 1L8 2L9 2L9 3L8 3L8 4L12 4L12 3L11 3L11 2L13 2L13 1L15 1L15 2L14 2L14 3L13 3L13 5L14 5L14 4L16 4L16 5L15 5L15 6L14 6L14 9L13 9L13 11L11 11L11 8L12 8L12 7L13 7L13 6L12 6L12 7L11 7L11 6L10 6L10 7L9 7L9 5L8 5L8 7L9 7L9 8L6 8L6 9L9 9L9 11L7 11L7 10L4 10L4 11L3 11L3 10L2 10L2 11L3 11L3 13L2 13L2 14L3 14L3 13L4 13L4 11L5 11L5 13L7 13L7 14L6 14L6 15L8 15L8 14L9 14L9 15L11 15L11 17L10 17L10 16L8 16L8 17L7 17L7 16L4 16L4 15L2 15L2 17L3 17L3 19L2 19L2 18L0 18L0 20L2 20L2 21L0 21L0 22L2 22L2 25L0 25L0 26L1 26L1 27L0 27L0 33L1 33L1 29L2 29L2 28L3 28L3 29L5 29L5 30L6 30L6 31L7 31L7 32L5 32L5 31L3 31L3 30L2 30L2 33L3 33L3 32L5 32L5 33L7 33L7 32L8 32L8 35L10 35L10 36L11 36L11 34L12 34L12 31L14 31L14 30L15 30L15 31L16 31L16 32L13 32L13 33L16 33L16 34L15 34L15 35L14 35L14 34L13 34L13 35L14 35L14 36L12 36L12 41L13 41L13 37L14 37L14 38L15 38L15 39L14 39L14 41L17 41L17 39L16 39L16 38L15 38L15 37L16 37L16 36L17 36L17 38L18 38L18 39L19 39L19 38L20 38L20 39L21 39L21 40L20 40L20 41L21 41L21 40L22 40L22 41L23 41L23 40L24 40L24 41L27 41L27 40L29 40L29 41L30 41L30 40L31 40L31 41L32 41L32 40L33 40L33 39L32 39L32 40L31 40L31 37L28 37L28 35L29 35L29 34L30 34L30 33L31 33L31 31L30 31L30 32L29 32L29 33L28 33L28 31L29 31L29 30L30 30L30 29L31 29L31 30L32 30L32 31L33 31L33 32L32 32L32 34L31 34L31 35L32 35L32 37L35 37L35 38L34 38L34 39L35 39L35 38L36 38L36 40L37 40L37 41L38 41L38 39L39 39L39 40L40 40L40 39L41 39L41 38L40 38L40 36L41 36L41 35L40 35L40 36L38 36L38 35L37 35L37 34L38 34L38 33L39 33L39 34L40 34L40 32L41 32L41 31L40 31L40 32L38 32L38 31L39 31L39 30L41 30L41 29L39 29L39 28L41 28L41 27L39 27L39 28L38 28L38 25L39 25L39 26L40 26L40 25L41 25L41 23L40 23L40 25L39 25L39 24L38 24L38 23L37 23L37 22L38 22L38 21L39 21L39 20L41 20L41 19L39 19L39 20L38 20L38 18L37 18L37 17L39 17L39 18L41 18L41 17L39 17L39 16L40 16L40 15L39 15L39 12L38 12L38 11L37 11L37 12L36 12L36 10L37 10L37 9L38 9L38 8L37 8L37 9L36 9L36 8L35 8L35 9L34 9L34 8L32 8L32 7L33 7L33 3L32 3L32 2L31 2L31 1L33 1L33 0L30 0L30 1L29 1L29 2L28 2L28 1L26 1L26 3L24 3L24 4L23 4L23 3L22 3L22 1L21 1L21 0L19 0L19 1L20 1L20 3L22 3L22 4L23 4L23 5L22 5L22 7L21 7L21 4L18 4L18 3L17 3L17 2L18 2L18 1L17 1L17 0ZM23 0L23 1L25 1L25 0ZM16 1L16 2L17 2L17 1ZM27 2L27 4L24 4L24 5L23 5L23 7L22 7L22 8L21 8L21 7L20 7L20 5L18 5L18 4L17 4L17 3L16 3L16 4L17 4L17 5L16 5L16 6L15 6L15 8L16 8L16 9L17 9L17 8L18 8L18 6L19 6L19 8L20 8L20 9L21 9L21 10L19 10L19 9L18 9L18 10L16 10L16 12L15 12L15 13L14 13L14 15L12 15L12 16L15 16L15 14L16 14L16 12L18 12L18 14L17 14L17 16L18 16L18 17L17 17L17 19L14 19L14 18L16 18L16 17L11 17L11 18L10 18L10 19L13 19L13 20L11 20L11 22L10 22L10 23L9 23L9 22L8 22L8 21L10 21L10 20L9 20L9 17L8 17L8 18L7 18L7 17L5 17L5 19L3 19L3 20L4 20L4 22L7 22L7 23L6 23L6 24L7 24L7 25L5 25L5 26L3 26L3 28L4 28L4 27L5 27L5 28L7 28L7 29L6 29L6 30L7 30L7 29L8 29L8 28L9 28L9 29L10 29L10 31L8 31L8 32L10 32L10 31L11 31L11 30L14 30L14 29L15 29L15 30L16 30L16 31L17 31L17 33L21 33L21 34L22 34L22 36L23 36L23 37L20 37L20 36L21 36L21 35L20 35L20 34L16 34L16 35L15 35L15 36L14 36L14 37L15 37L15 36L16 36L16 35L17 35L17 36L19 36L19 37L18 37L18 38L19 38L19 37L20 37L20 38L21 38L21 39L22 39L22 38L23 38L23 39L24 39L24 40L27 40L27 38L28 38L28 39L29 39L29 40L30 40L30 39L29 39L29 38L28 38L28 37L26 37L26 38L25 38L25 37L24 37L24 35L25 35L25 36L27 36L27 35L26 35L26 34L25 34L25 33L24 33L24 34L22 34L22 33L23 33L23 32L21 32L21 31L20 31L20 30L23 30L23 31L24 31L24 32L26 32L26 30L28 30L28 29L25 29L25 28L26 28L26 27L27 27L27 26L28 26L28 27L29 27L29 28L30 28L30 27L29 27L29 26L30 26L30 25L31 25L31 27L32 27L32 25L33 25L33 26L34 26L34 27L33 27L33 28L32 28L32 30L33 30L33 31L34 31L34 32L35 32L35 31L38 31L38 30L39 30L39 29L37 29L37 30L35 30L35 29L36 29L36 28L37 28L37 26L36 26L36 25L38 25L38 24L37 24L37 23L35 23L35 24L34 24L34 21L37 21L37 18L36 18L36 17L37 17L37 16L39 16L39 15L38 15L38 14L36 14L36 16L35 16L35 14L34 14L34 13L36 13L36 12L35 12L35 11L34 11L34 9L33 9L33 11L32 11L32 10L31 10L31 9L32 9L32 8L31 8L31 7L32 7L32 5L31 5L31 4L32 4L32 3L31 3L31 2L29 2L29 3L28 3L28 2ZM29 3L29 4L28 4L28 5L26 5L26 8L24 8L24 9L23 9L23 8L22 8L22 9L23 9L23 10L21 10L21 12L23 12L23 13L19 13L19 14L24 14L24 12L23 12L23 10L24 10L24 11L25 11L25 10L26 10L26 11L27 11L27 12L28 12L28 14L26 14L26 15L27 15L27 17L26 17L26 16L25 16L25 15L24 15L24 16L23 16L23 15L20 15L20 17L18 17L18 18L20 18L20 19L18 19L18 20L17 20L17 21L16 21L16 20L15 20L15 21L14 21L14 20L13 20L13 21L12 21L12 22L13 22L13 21L14 21L14 24L13 24L13 23L12 23L12 25L11 25L11 23L10 23L10 25L11 25L11 26L12 26L12 29L14 29L14 28L15 28L15 27L16 27L16 26L17 26L17 27L19 27L19 26L20 26L20 28L21 28L21 29L23 29L23 30L24 30L24 28L23 28L23 27L21 27L21 26L22 26L22 25L23 25L23 26L24 26L24 25L23 25L23 24L25 24L25 25L28 25L28 26L29 26L29 25L30 25L30 24L29 24L29 25L28 25L28 24L25 24L25 22L24 22L24 21L27 21L27 20L29 20L29 21L28 21L28 22L27 22L27 23L28 23L28 22L29 22L29 21L30 21L30 20L29 20L29 17L30 17L30 18L33 18L33 19L32 19L32 20L31 20L31 22L33 22L33 21L34 21L34 20L36 20L36 18L35 18L35 17L32 17L32 16L31 16L31 15L30 15L30 14L32 14L32 15L33 15L33 16L34 16L34 15L33 15L33 13L34 13L34 12L32 12L32 13L30 13L30 12L28 12L28 11L29 11L29 9L30 9L30 8L29 8L29 6L28 6L28 5L29 5L29 4L30 4L30 3ZM24 5L24 7L25 7L25 5ZM30 5L30 7L31 7L31 5ZM16 6L16 7L17 7L17 6ZM27 6L27 8L26 8L26 9L27 9L27 10L28 10L28 9L29 9L29 8L28 8L28 6ZM10 7L10 8L11 8L11 7ZM0 8L0 9L5 9L5 8ZM27 8L27 9L28 9L28 8ZM39 8L39 10L41 10L41 9L40 9L40 8ZM24 9L24 10L25 10L25 9ZM18 10L18 11L19 11L19 12L20 12L20 11L19 11L19 10ZM0 11L0 13L1 13L1 11ZM6 11L6 12L7 12L7 13L9 13L9 14L10 14L10 12L11 12L11 14L13 14L13 13L12 13L12 12L11 12L11 11L10 11L10 12L7 12L7 11ZM13 11L13 12L14 12L14 11ZM25 12L25 13L26 13L26 12ZM37 12L37 13L38 13L38 12ZM40 12L40 14L41 14L41 12ZM29 13L29 14L30 14L30 13ZM28 15L28 17L27 17L27 18L28 18L28 17L29 17L29 16L30 16L30 17L31 17L31 16L30 16L30 15ZM0 16L0 17L1 17L1 16ZM21 16L21 18L23 18L23 21L24 21L24 18L26 18L26 17L24 17L24 18L23 18L23 17L22 17L22 16ZM6 18L6 19L5 19L5 21L8 21L8 19L7 19L7 18ZM34 18L34 19L35 19L35 18ZM6 19L6 20L7 20L7 19ZM20 19L20 20L18 20L18 22L19 22L19 23L22 23L22 21L21 21L21 19ZM25 19L25 20L27 20L27 19ZM32 20L32 21L33 21L33 20ZM15 21L15 22L16 22L16 25L15 25L15 24L14 24L14 25L15 25L15 26L16 26L16 25L17 25L17 26L19 26L19 25L22 25L22 24L18 24L18 23L17 23L17 22L16 22L16 21ZM19 21L19 22L21 22L21 21ZM40 21L40 22L41 22L41 21ZM23 22L23 23L24 23L24 22ZM7 23L7 24L9 24L9 23ZM31 23L31 24L33 24L33 23ZM3 24L3 25L4 25L4 24ZM8 25L8 27L7 27L7 26L5 26L5 27L7 27L7 28L8 28L8 27L9 27L9 28L11 28L11 27L10 27L10 26L9 26L9 25ZM12 25L12 26L13 26L13 28L14 28L14 26L13 26L13 25ZM34 25L34 26L35 26L35 25ZM1 27L1 28L2 28L2 27ZM34 27L34 28L35 28L35 27ZM16 28L16 30L18 30L18 32L19 32L19 30L20 30L20 29L19 29L19 28ZM18 29L18 30L19 30L19 29ZM9 33L9 34L11 34L11 33ZM27 33L27 34L28 34L28 33ZM33 33L33 36L36 36L36 33ZM34 34L34 35L35 35L35 34ZM19 35L19 36L20 36L20 35ZM8 36L8 41L11 41L11 40L9 40L9 38L10 38L10 37L9 37L9 36ZM37 36L37 37L36 37L36 38L37 38L37 39L38 39L38 38L39 38L39 37L38 37L38 36ZM23 37L23 38L24 38L24 37ZM37 37L37 38L38 38L38 37ZM15 39L15 40L16 40L16 39ZM34 40L34 41L35 41L35 40ZM0 0L0 7L7 7L7 0ZM1 1L1 6L6 6L6 1ZM2 2L2 5L5 5L5 2ZM41 0L34 0L34 7L41 7ZM40 1L35 1L35 6L40 6ZM39 2L36 2L36 5L39 5ZM0 41L7 41L7 34L0 34ZM1 40L6 40L6 35L1 35ZM2 39L5 39L5 36L2 36Z\" fill=\"#2d3748\"/></g></g></svg';

  return (
    <DataGrid
      table={table}
      recordCount={filteredData?.length || 0}
      tableLayout={{
        columnsPinnable: false,
        columnsMovable: true,
        columnsVisibility: true,
        cellBorder: true,
      }}
    >
      <Card>
        <CardHeader>
          <CardHeading>
            {/* <div dangerouslySetInnerHTML={{__html: qr}} /> */}

            <div className="flex items-center gap-2.5">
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
        <CardTable className="h-[70vh]">
          <ScrollArea>
            <DataGridTable />
            <ScrollBar orientation="horizontal" />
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

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-unused-vars */
('use client');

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

// const data: IData[] = [
//   {
//     id: '1',
//     member: {
//       avatar: '300-3.png',
//       name: 'Tyler Hero',
//       tasks: '26',
//     },
//     location: {
//       name: 'Estonia',
//       flag: 'estonia.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Current session',
//   },
//   {
//     id: '2',
//     member: {
//       avatar: '300-2.png',
//       name: 'Esther Howard',
//       tasks: '639',
//     },
//     location: {
//       name: 'Malaysia',
//       flag: 'malaysia.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '3',
//     member: {
//       avatar: '300-11.png',
//       name: 'Jacob Jones',
//       tasks: '125',
//     },
//     location: {
//       name: 'Ukraine',
//       flag: 'ukraine.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Today, 9:53 am',
//   },
//   {
//     id: '4',
//     member: {
//       avatar: '300-2.png',
//       name: 'Cody Fisher',
//       tasks: '81',
//     },
//     location: {
//       name: 'Canada',
//       flag: 'canada.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Current session',
//   },
//   {
//     id: '5',
//     member: {
//       avatar: '300-5.png',
//       name: 'Leslie Alexander',
//       tasks: '203',
//     },
//     location: {
//       name: 'India',
//       flag: 'india.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Month ago',
//   },
//   {
//     id: '6',
//     member: {
//       avatar: '300-6.png',
//       name: 'Brooklyn Simmons',
//       tasks: '45',
//     },
//     location: {
//       name: 'Spain',
//       flag: 'spain.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 3:45 pm',
//   },
//   {
//     id: '7',
//     member: {
//       avatar: '300-7.png',
//       name: 'Darlene Robertson',
//       tasks: '108',
//     },
//     location: {
//       name: 'Germany',
//       flag: 'germany.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: '2 days ago',
//   },
//   {
//     id: '8',
//     member: {
//       avatar: '300-8.png',
//       name: 'Jerome Bell',
//       tasks: '91',
//     },
//     location: {
//       name: 'France',
//       flag: 'france.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '9',
//     member: {
//       avatar: '300-9.png',
//       name: 'Devon Lane',
//       tasks: '56',
//     },
//     location: {
//       name: 'Japan',
//       flag: 'japan.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 11:00 am',
//   },
//   {
//     id: '10',
//     member: {
//       avatar: '300-10.png',
//       name: 'Jane Cooper',
//       tasks: '47',
//     },
//     location: {
//       name: 'South Korea',
//       flag: 'south-korea.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: '3 days ago',
//   },
//   {
//     id: '11',
//     member: {
//       avatar: '300-12.png',
//       name: 'Ronald Richards',
//       tasks: '64',
//     },
//     location: {
//       name: 'Brazil',
//       flag: 'brazil.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Month ago',
//   },
//   {
//     id: '12',
//     member: {
//       avatar: '300-13.png',
//       name: 'Kathryn Murphy',
//       tasks: '78',
//     },
//     location: {
//       name: 'United Kingdom',
//       flag: 'united-kingdom.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 10:30 am',
//   },
//   {
//     id: '13',
//     member: {
//       avatar: '300-14.png',
//       name: 'Jacob Smith',
//       tasks: '92',
//     },
//     location: {
//       name: 'Australia',
//       flag: 'australia.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '14',
//     member: {
//       avatar: '300-15.png',
//       name: 'Kristin Watson',
//       tasks: '102',
//     },
//     location: {
//       name: 'Italy',
//       flag: 'italy.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Today, 8:00 am',
//   },
//   {
//     id: '15',
//     member: {
//       avatar: '300-16.png',
//       name: 'Cameron Williamson',
//       tasks: '58',
//     },
//     location: {
//       name: 'Russia',
//       flag: 'russia.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: '2 days ago',
//   },
//   {
//     id: '16',
//     member: {
//       avatar: '300-17.png',
//       name: 'Courtney Henry',
//       tasks: '75',
//     },
//     location: {
//       name: 'India',
//       flag: 'india.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Month ago',
//   },
//   {
//     id: '17',
//     member: {
//       avatar: '300-18.png',
//       name: 'Ralph Edwards',
//       tasks: '109',
//     },
//     location: {
//       name: 'Spain',
//       flag: 'spain.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '18',
//     member: {
//       avatar: '300-19.png',
//       name: 'Arlene McCoy',
//       tasks: '84',
//     },
//     location: {
//       name: 'Canada',
//       flag: 'canada.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 1:00 pm',
//   },
//   {
//     id: '19',
//     member: {
//       avatar: '300-20.png',
//       name: 'Theresa Webb',
//       tasks: '56',
//     },
//     location: {
//       name: 'Malaysia',
//       flag: 'malaysia.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '20',
//     member: {
//       avatar: '300-21.png',
//       name: 'Guy Hawkins',
//       tasks: '68',
//     },
//     location: {
//       name: 'Estonia',
//       flag: 'estonia.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Today, 3:00 pm',
//   },
//   {
//     id: '21',
//     member: {
//       avatar: '300-22.png',
//       name: 'Floyd Miles',
//       tasks: '43',
//     },
//     location: {
//       name: 'Ukraine',
//       flag: 'ukraine.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 11:45 am',
//   },
//   {
//     id: '22',
//     member: {
//       avatar: '300-23.png',
//       name: 'Devon Lane',
//       tasks: '91',
//     },
//     location: {
//       name: 'India',
//       flag: 'india.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Month ago',
//   },
//   {
//     id: '23',
//     member: {
//       avatar: '300-24.png',
//       name: 'Ronald Richards',
//       tasks: '78',
//     },
//     location: {
//       name: 'France',
//       flag: 'france.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '24',
//     member: {
//       avatar: '300-25.png',
//       name: 'Kathryn Murphy',
//       tasks: '85',
//     },
//     location: {
//       name: 'Japan',
//       flag: 'japan.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 4:00 pm',
//   },
//   {
//     id: '25',
//     member: {
//       avatar: '300-26.png',
//       name: 'Jacob Smith',
//       tasks: '92',
//     },
//     location: {
//       name: 'South Korea',
//       flag: 'south-korea.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '26',
//     member: {
//       avatar: '300-27.png',
//       name: 'Kristin Watson',
//       tasks: '102',
//     },
//     location: {
//       name: 'Italy',
//       flag: 'italy.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Today, 8:00 am',
//   },
//   {
//     id: '27',
//     member: {
//       avatar: '300-28.png',
//       name: 'Cameron Williamson',
//       tasks: '58',
//     },
//     location: {
//       name: 'Russia',
//       flag: 'russia.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: '2 days ago',
//   },
//   {
//     id: '28',
//     member: {
//       avatar: '300-29.png',
//       name: 'Courtney Henry',
//       tasks: '75',
//     },
//     location: {
//       name: 'Spain',
//       flag: 'spain.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Month ago',
//   },
//   {
//     id: '29',
//     member: {
//       avatar: '300-30.png',
//       name: 'Ralph Edwards',
//       tasks: '109',
//     },
//     location: {
//       name: 'Canada',
//       flag: 'canada.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '30',
//     member: {
//       avatar: '300-31.png',
//       name: 'Arlene McCoy',
//       tasks: '84',
//     },
//     location: {
//       name: 'Malaysia',
//       flag: 'malaysia.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 1:00 pm',
//   },
//   {
//     id: '31',
//     member: {
//       avatar: '300-32.png',
//       name: 'Theresa Webb',
//       tasks: '56',
//     },
//     location: {
//       name: 'Estonia',
//       flag: 'estonia.svg',
//     },
//     status: {
//       label: 'On Leave',
//       variant: 'destructive',
//     },
//     recentlyActivity: 'Week ago',
//   },
//   {
//     id: '32',
//     member: {
//       avatar: '300-33.png',
//       name: 'Guy Hawkins',
//       tasks: '68',
//     },
//     location: {
//       name: 'Ukraine',
//       flag: 'ukraine.svg',
//     },
//     status: {
//       label: 'Remote',
//       variant: 'primary',
//     },
//     recentlyActivity: 'Today, 3:00 pm',
//   },
//   {
//     id: '33',
//     member: {
//       avatar: '300-34.png',
//       name: 'Floyd Miles',
//       tasks: '43',
//     },
//     location: {
//       name: 'India',
//       flag: 'india.svg',
//     },
//     status: {
//       label: 'In Office',
//       variant: 'success',
//     },
//     recentlyActivity: 'Today, 11:45 am',
//   },
// ];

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
            onClick={() => {
              navigate('/user-profile');
            }}
          >
            <Edit />
            Edit
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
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
            shape="circle"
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
      console.log('Deleting user:');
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
          {selectedRows.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="destructive"
                onClick={() => setConfirmOpen(true)}
              >
                <Trash />
                Delete Selected
              </Button>
              {showStatusChip && (
                <Button variant="outline" onClick={clearStatusFilter}>
                  Status
                  <X className="w-4 h-4 text-muted-foreground" />
                </Button>
              )}

              {!showRoleChip && (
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
          )}
          <div className="flex flex-wrap items-center gap-2.5">
            <Button onClick={() => setIsAddUserModal(true)}>Add Member</Button>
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
          description="Are you sure you want to delete?This cannot be undone"
        />
      </>
    );
  };
  const handleRowClick = (row: IData) => {
    console.log('Row clicked:', row);
  };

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
        headerSticky: true,
        columnsPinnable: true,
        columnsMovable: true,
        columnsVisibility: true,
        cellBorder: true,
      }}
      tableClassNames={{
        headerSticky:
          'sticky top-0 z-20 bg-background shadow-sm backdrop-blur-xs',
      }}
    >
      <Card>
        <CardHeader>
          <CardHeading>
            <div className="flex items-center gap-2.5">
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
        <CardTable className="h-[20vh] ">
          <ScrollArea>
            <DataGridTable />

            <ScrollBar orientation="horizontal" />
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
