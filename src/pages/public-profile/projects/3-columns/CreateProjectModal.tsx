/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { RiCheckboxCircleFill } from '@remixicon/react';
import { format } from 'date-fns';
import { useFormik } from 'formik';
import { Calendar, Check, Dot, FileImage, Users, Zap } from 'lucide-react';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { Alert, AlertIcon, AlertTitle } from '@/components/ui/alert';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarComp } from '@/components/ui/calendar';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { IProjects2Item, TeamMember } from './components';
import { ProjectLogoPicker } from './project-logo-picker';
import 'react-day-picker/dist/style.css';

//Validation Schema
const baseSchema = Yup.object({
  name: Yup.string().required('Project name is required'),
  description: Yup.string(),
});

function DatePicker({
  value,
  onChange,
  placeholder,
  minDate,
  maxDate,
  disabledDates,
}: {
  value: Date | null;
  onChange: (date: Date | null) => void;
  placeholder: string;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: (date: Date) => boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={`relative h-9 px-3 min-w-[130px] text-xs justify-start gap-1.5 font-normal ${
            !value ? 'text-muted-foreground' : ''
          }`}
        >
          <Calendar className="size-3 shrink-0" />
          {value ? (
            format(value, 'dd/MM/yyyy')
          ) : (
            <span className="font-semibold text-gray-900">{placeholder}</span>
          )}

          {value && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange(null);
              }}
              className="absolute right-2 flex items-center justify-center size-4 rounded-full hover:bg-muted transition-colors cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-3 text-muted-foreground"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        sideOffset={6}
        className="p-0 w-auto bg-background rounded-md border border-border shadow-sm"
      >
        <CalendarComp
          mode="single"
          selected={value || undefined}
          onSelect={(date) => {
            onChange(date ?? null);
            setOpen(false);
          }}
          fromDate={minDate}
          toDate={maxDate}
          disabled={disabledDates}
          captionLayout="dropdown"
          initialFocus
          className="rounded-md"
        />
      </PopoverContent>
    </Popover>
  );
}

export function CreateProjectModal({
  isOpen,
  onClose,
  onAddProject,
}: {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (project: IProjects2Item) => void;
}) {
  const [selectedMembers, setSelectedMembers] = useState<TeamMember[]>([]);
  const [selectedManagers, setSelectedManagers] = useState<TeamMember[]>([]);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [dateError, setDateError] = useState<string | null>(null);

  const [selectedLogo, setSelectedLogo] = useState<{
    icon?: string;
    emoji?: string;
    color?: string;
  }>();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setSelectedFiles((prev) => [...prev, ...filesArray]);
      e.target.value = '';
    }
  };

  const removeFile = (index: number) =>
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));

  const existingMembers: TeamMember[] = [
    { name: 'Varun', filename: '300-3.png', id: '' },
    { name: 'Kishore', filename: '300-2.png', id: '' },
    { name: 'Rahul', filename: '300-5.png', id: '' },
    { name: 'Ramu', filename: '300-6.png', id: '' },
    {
      fallback: 'S',
      name: 'Sam',
      id: '',
      variant: 'text-primary-foreground bg-primary',
    },
  ];

  const statusOptions = [
    { name: 'Backlog', color: '#E4B200' },
    { name: 'Planned', color: '#8B8B8B' },
    { name: 'In Progress', color: '#0EA5E9' },
    { name: 'Completed', color: '#22C55E' },
    { name: 'Canceled', color: '#EF4444' },
  ];

  const sortWithPinned = (list: any[], pinned: string[]) => {
    const set = new Set(pinned);
    return [
      ...list.filter((i) => set.has(i.name)),
      ...list.filter((i) => !set.has(i.name)),
    ];
  };

  const filteredMembers = useMemo(
    () =>
      sortWithPinned(
        existingMembers,
        selectedMembers.map((s) => s.name),
      ),
    [existingMembers, selectedMembers],
  );

  const filteredManagers = useMemo(
    () =>
      sortWithPinned(
        existingMembers,
        selectedManagers.map((s) => s.name),
      ),
    [existingMembers, selectedManagers],
  );

  const AvatarEl = ({ member }: { member: TeamMember }) => (
    <Avatar className="h-7 w-7">
      {member.filename ? (
        <AvatarImage src={`/media/avatars/${member.filename}`} />
      ) : (
        <AvatarFallback>{member.fallback ?? member.name[0]}</AvatarFallback>
      )}
    </Avatar>
  );

  // --- Formik setup ---
  const formik = useFormik({
    initialValues: {
      name: '',
      description: '',
      startDate: '',
      endDate: '',
      manager: '',
    },
    validationSchema: baseSchema,
    onSubmit: (values) => {
      const newProject: IProjects2Item = {
        slug: '',
        logo: 'default.svg',
        name: values.name,
        description: values.description,
        startDate: values.startDate,
        endDate: values.endDate,
        status: status
          ? { label: status, variant: 'primary' }
          : { label: 'Planned', variant: 'secondary' },
        progress: { variant: 'bg-primary', value: 0 },
        team: { size: 'size-[30px]', group: selectedMembers },
      };
      // project add toast
      onAddProject(newProject);
      toast.custom(
        (t) => (
          <Alert variant="success" icon="info" onClose={() => toast.dismiss(t)}>
            <AlertIcon>
              <RiCheckboxCircleFill />
            </AlertIcon>
            <AlertTitle>{`Project "${values.name}" created successfully`}</AlertTitle>
          </Alert>
        ),
        { position: 'top-right' },
      );

      resetAll();
      onClose();
    },
  });

  const resetAll = () => {
    formik.resetForm();
    formik.setErrors({});
    formik.setTouched({});
    setSelectedMembers([]);
    setSelectedManagers([]);
    setStartDate(null);
    setEndDate(null);
    setStatus(null);
    setSelectedFiles([]);
    setSelectedLogo(undefined);
  };

  useEffect(() => {
    if (!isOpen) resetAll();
  }, [isOpen]);
  // validate and sync errors
  const validateAll = async () => {
    formik.setFieldValue(
      'startDate',
      startDate ? startDate.toISOString().split('T')[0] : '',
    );
    formik.setFieldValue(
      'endDate',
      endDate ? endDate.toISOString().split('T')[0] : '',
    );

    const schemaErrors = await formik.validateForm();
    const customErrors: Record<string, string> = {};

    if (startDate && endDate && endDate < startDate)
      customErrors.endDate = 'End date must be after start date';

    const combined = { ...schemaErrors, ...customErrors };
    formik.setTouched({
      name: true,
      description: true,
      startDate: true,
      endDate: true,
      manager: true,
    });

    if (Object.keys(combined).length > 0) {
      formik.setErrors(combined);
      return;
    }

    formik.handleSubmit();
  };

  const handleCancel = () => {
    resetAll();
    setTimeout(() => onClose(), 0);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl p-4 rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <DialogHeader className="px-4 py-4 border-b border-border flex justify-between">
          <DialogTitle className="text-lg font-semibold text-foreground">
            Create New Project
          </DialogTitle>
        </DialogHeader>

        <DialogBody className="px-4 py-4">
          {/* NAME */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <ProjectLogoPicker
                value={selectedLogo}
                onChange={setSelectedLogo}
              />
              <Input
                name="name"
                placeholder="Project name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="text-lg font-semibold border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus:outline-none focus:border-primary/60"
              />
            </div>
            {formik.touched.name && formik.errors.name && (
              <p className="text-xs text-destructive leading-tight my-2 mb-3">
                {formik.errors.name}
              </p>
            )}
          </div>

          {/* TOOLBAR */}
          <div className="flex flex-wrap gap-2 mb-4 ">
            {/* STATUS */}
            {/* <Popover>
              <PopoverTrigger asChild>
                <Button
                  className="h-9 px-3 min-w-[110px] text-xs justify-start gap-1.5"
                  variant="outline"
                >
                  <Dot
                    style={{
                      color:
                        statusOptions.find((s) => s.name === status)?.color ??
                        '#9CA3AF',
                    }}
                  />
                  <span className="truncate">{status ?? 'Status'}</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="p-2 w-[200px] border border-border rounded-md shadow-sm bg-background z-[9999]"
                align="start"
                sideOffset={6}
              >
                {statusOptions.map((opt) => (
                  <button
                    key={opt.name}
                    onClick={() => setStatus(opt.name)}
                    className="flex justify-between items-center w-full px-2 py-1.5 text-sm rounded-md hover:bg-muted cursor-pointer"
                  >
                    <span className="flex items-center gap-1">
                      <Dot style={{ color: opt.color }} size={22} /> {opt.name}
                    </span>
                    {status === opt.name && <Check className="size-3" />}
                  </button>
                ))}
              </PopoverContent>
            </Popover> */}

            {/* START DATE */}
            <DatePicker
              value={startDate}
              onChange={(date) => {
                setStartDate(date);
                setDateError(null); // clear error when corrected

                // If start > end, reset end and show hint
                if (endDate && date && endDate < date) {
                  setEndDate(null);
                  setDateError('End date must be after start date');
                }
              }}
              placeholder="Start Date"
              minDate={new Date()}
            />

            {/* END DATE */}
            <DatePicker
              value={endDate}
              onChange={(date) => {
                if (startDate && date && date < startDate) {
                  setDateError('End date cannot be before start date');
                  return;
                }

                setDateError(null);
                setEndDate(date);
              }}
              placeholder="End Date"
              minDate={startDate ?? new Date()}
            />

            {/* MEMBERS */}
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  className="h-9 px-3 min-w-[130px] text-xs justify-start gap-1.5"
                  variant="outline"
                >
                  <Users className="size-3" />
                  <span className="truncate">
                    {selectedMembers.length
                      ? `${selectedMembers.length} Member(s)`
                      : 'Member(s)'}
                  </span>
                </Button>
              </PopoverTrigger>

              <PopoverContent
                className="p-2 w-[220px] border border-border rounded-md bg-background shadow-md"
                align="start"
              >
                {/* Search Input */}
                <div className="sticky top-0 bg-background z-10 pb-1 mb-1">
                  <Input
                    placeholder="Search members..."
                    className="h-8 text-xs px-2 py-1 border-input focus-visible:ring-1 focus-visible:ring-primary"
                    onChange={(e) => {
                      const term = e.target.value.toLowerCase();
                      const filtered = existingMembers.filter((m) =>
                        m.name.toLowerCase().includes(term),
                      );
                      setFilteredMembers(
                        sortWithPinned(
                          filtered,
                          selectedMembers.map((s) => s.name),
                        ),
                      );
                    }}
                  />
                </div>

                {/* Members List */}
                <div className="max-h-[180px] overflow-y-auto">
                  {filteredMembers.map((m) => {
                    const checked = selectedMembers.some(
                      (x) => x.name === m.name,
                    );
                    return (
                      <div
                        key={m.name}
                        className="flex justify-between items-center px-2 py-1.5 text-sm rounded-md hover:bg-muted cursor-pointer"
                        onClick={() =>
                          setSelectedMembers((prev) =>
                            prev.some((x) => x.name === m.name)
                              ? prev.filter((x) => x.name !== m.name)
                              : [...prev, m],
                          )
                        }
                      >
                        <div className="flex items-center gap-2">
                          <AvatarEl member={m} />
                          {m.name}
                        </div>
                        {checked && <Check className="size-3" />}
                      </div>
                    );
                  })}
                  {!filteredMembers.length && (
                    <p className="text-xs text-muted-foreground text-center py-2">
                      No members found
                    </p>
                  )}
                </div>
              </PopoverContent>
            </Popover>
          </div>
          {dateError && (
            <p className="text-xs text-destructive leading-tight -mt-1 mb-2">
              {dateError}
            </p>
          )}

          {/* DESCRIPTION */}
          <div>
            <textarea
              name="description"
              placeholder="Write project description..."
              rows={8}
              className="w-full text-sm rounded-md border border-input bg-background px-3 py-2 resize-none outline-none"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.description && formik.errors.description && (
              <p className="text-xs text-destructive leading-tight my-2">
                {formik.errors.description}
              </p>
            )}
          </div>

          {/* FILE UPLOAD */}
          {/* <div>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />
            <Button
              variant="outline"
              size="sm"
              className="mt-2 gap-2 text-xs hover:bg-muted px-3"
              type="button"
              onClick={() => fileInputRef.current?.click()}
            >
              <FileImage className="size-3" /> Upload Attachments
            </Button>
            {selectedFiles.length > 0 && (
              <div className="mt-2">
                {selectedFiles.map((file, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs bg-muted/30 border border-border rounded-md px-2 py-1"
                  >
                    <span className="truncate w-[80%]">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      className="text-destructive hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div> */}
        </DialogBody>

        <DialogFooter className="px-4 py-4 border-t border-border flex justify-end gap-2.5">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button type="button" onClick={validateAll}>
            Create Project
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

{
  /* MANAGERS */
}
// <Popover>
//   <PopoverTrigger asChild>
//     <Button
//       className="h-9 px-3 min-w-[130px] text-xs justify-start gap-1.5"
//       variant="outline"
//     >
//       <Zap className="size-3" />
//       <span className="truncate">
//         {selectedManagers.length
//           ? `${selectedManagers.length} Manager(s)`
//           : 'Manager(s)'}
//       </span>
//     </Button>
//   </PopoverTrigger>

//   <PopoverContent
//     className="p-2 w-[220px] border border-border rounded-md bg-background shadow-md"
//     align="start"
//   >
//     {/* Search Input */}
//     <div className="sticky top-0 bg-background z-10 pb-1 mb-1">
//       <Input
//         placeholder="Search managers..."
//         className="h-8 text-xs px-2 py-1 border-input focus-visible:ring-1 focus-visible:ring-primary"
//         onChange={(e) => {
//           const term = e.target.value.toLowerCase();
//           const filtered = existingMembers.filter((m) =>
//             m.name.toLowerCase().includes(term),
//           );
//           setFilteredManagers(
//             sortWithPinned(
//               filtered,
//               selectedManagers.map((s) => s.name),
//             ),
//           );
//         }}
//       />
//     </div>

//     {/* Managers List */}
//     <div className="max-h-[180px] overflow-y-auto">
//       {filteredManagers.map((m) => {
//         const checked = selectedManagers.some(
//           (x) => x.name === m.name,
//         );
//         return (
//           <div
//             key={m.name}
//             className="flex justify-between items-center px-2 py-1.5 text-sm rounded-md hover:bg-muted cursor-pointer"
//             onClick={() =>
//               setSelectedManagers((prev) =>
//                 prev.some((x) => x.name === m.name)
//                   ? prev.filter((x) => x.name !== m.name)
//                   : [...prev, m],
//               )
//             }
//           >
//             <div className="flex items-center gap-2">
//               <AvatarEl member={m} />
//               {m.name}
//             </div>
//             {checked && <Check className="size-3" />}
//           </div>
//         );
//       })}
//       {!filteredManagers.length && (
//         <p className="text-xs text-muted-foreground text-center py-2">
//           No managers found
//         </p>
//       )}
//     </div>
//   </PopoverContent>
// </Popover>
