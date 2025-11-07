/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { useState } from 'react';
import { CardProject, CardProjectRow } from '@/partials/cards';
import { LayoutGrid, List, MoreVertical, Plus } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { toAbsoluteUrl } from '@/lib/helpers';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

export interface TeamMember {
  id: string | number;
  name?: string;
  filename?: string;
  variant?: string;
  fallback?: string;
}

export interface IProjects2Item {
  slug: string;
  logo: string;
  name: string;
  description: string;
  startDate?: string;
  endDate?: string;
  status: {
    variant?:
      | 'primary'
      | 'destructive'
      | 'secondary'
      | 'info'
      | 'success'
      | 'warning'
      | null
      | undefined;
    label: string;
  };
  progress: {
    variant: string;
    value: number;
  };
  team: {
    size?: string;
    group: TeamMember[];
    more?: {
      variant?: string;
      number?: number;
    };
  };
}

type IProjects2Items = Array<IProjects2Item>;

interface Projects2Props {
  projects: IProjects2Items;
  setProjects: React.Dispatch<React.SetStateAction<IProjects2Items>>;
  isAdmin?: boolean;
}

// Sample available users
const availableUsers: TeamMember[] = [
  { id: 1, name: 'Alex Johnson', filename: '300-2.png', fallback: 'A' },
  { id: 2, name: 'Riya Sharma', filename: '300-3.png', fallback: 'R' },
  { id: 3, name: 'Kevin Brown', filename: '300-4.png', fallback: 'K' },
  { id: 4, name: 'Maria Gomez', filename: '300-5.png', fallback: 'M' },
  { id: 5, name: 'Sofia Lee', filename: '300-6.png', fallback: 'S' },
];

export const Projects2 = ({
  projects,
  setProjects,
  isAdmin = true,
}: Projects2Props) => {
  const [activeView, setActiveView] = useState<'cards' | 'list'>('list');
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<IProjects2Item | null>(
    null,
  );

  const [editForm, setEditForm] = useState({
    slug: '',
    name: '',
    description: '',
    startDate: '',
    endDate: '',
    statusLabel: '',
    statusVariant: 'primary' as IProjects2Item['status']['variant'],
  });

  // Save project edits
  const saveProjectEdits = () => {
    if (!editingProject) return;
    setProjects((prev) =>
      prev.map((p) =>
        p.slug === editingProject.slug
          ? {
              ...p,
              name: editForm.name,
              description: editForm.description,
              startDate: editForm.startDate || undefined,
              endDate: editForm.endDate || undefined,
              status: {
                label: editForm.statusLabel || editingProject.status.label,
                variant: editForm.statusVariant,
              },
            }
          : p,
      ),
    );
    setIsEditOpen(false);
    setEditingProject(null);
  };

  // Add user to project
  const handleAddUser = (projectSlug: string, newUser: TeamMember) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.slug === projectSlug
          ? {
              ...p,
              team: {
                ...p.team,
                group: [...p.team.group, newUser],
              },
            }
          : p,
      ),
    );
  };

  const renderProjectCard = (project: IProjects2Item) => {
    const teamWithAdd = [
      ...project.team.group,
      ...(1
        ? [{ id: 'add', name: 'Add User', fallback: '+', variant: 'add' }]
        : []),
    ];

    return (
      <div key={project.slug} className="cursor-pointer">
        <CardProject
          logo={project.logo}
          name={project.name}
          description={project.description}
          startDate={project.startDate}
          endDate={project.endDate}
          status={project.status}
          progress={project.progress}
          team={{ ...project.team, group: teamWithAdd }}
          customTeamRender={(member, idx) => {
            if (member.fallback === '+') {
              return (
                <DropdownMenu key={`add-${idx}`}>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center"
                    >
                      <Avatar className="size-[30px] rounded-full overflow-hidden   transition-all border border-border ring-2 ring-background bg-muted ">
                        <AvatarFallback className=" font-semibold cursor-pointer text-[14px]">
                          <Plus size={15} />
                        </AvatarFallback>
                      </Avatar>
                    </button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="start"
                    sideOffset={6}
                    className="w-56 p-1 space-y-1 rounded-lg border border-border bg-popover shadow-md z-[9999]"
                  >
                    <div className="px-2 py-1 text-xs font-medium text-muted-foreground">
                      Add user to <strong>{project.name}</strong>
                    </div>
                    <DropdownMenuSeparator />

                    {availableUsers.map((u) => {
                      const isAlreadyInTeam = project.team.group.some(
                        (m) => m.id === u.id,
                      );
                      return (
                        <DropdownMenuItem
                          key={u.id}
                          disabled={isAlreadyInTeam}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!isAlreadyInTeam)
                              handleAddUser(project.slug, u);
                          }}
                          className={cn(
                            'flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors',
                            isAlreadyInTeam
                              ? 'opacity-60 cursor-not-allowed bg-muted'
                              : 'cursor-pointer hover:bg-muted/70',
                          )}
                        >
                          <Avatar className="size-6 rounded-full overflow-hidden">
                            {u.filename ? (
                              <AvatarImage
                                src={toAbsoluteUrl(
                                  `/media/avatars/${u.filename}`,
                                )}
                                className="object-cover rounded-full"
                              />
                            ) : (
                              <AvatarFallback className="text-black">
                                {u.fallback}
                              </AvatarFallback>
                            )}
                          </Avatar>
                          <span className="truncate text-black">{u.name}</span>
                          {isAlreadyInTeam && (
                            <span className="ml-auto text-[10px] text-muted-foreground font-medium">
                              Added
                            </span>
                          )}
                        </DropdownMenuItem>
                      );
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>
              );
            }

            return (
              <div key={idx} className="inline-block -ml-1 first:ml-0">
                <Avatar className="size-[30px] rounded-full overflow-hidden ring-2 ring-background bg-muted hover:ring-primary/30 transition-all">
                  {member.filename ? (
                    <AvatarImage
                      src={toAbsoluteUrl(`/media/avatars/${member.filename}`)}
                      className="object-cover rounded-full"
                    />
                  ) : (
                    <AvatarFallback className="text-black font-medium bg-muted">
                      {member.fallback ?? member.name?.charAt(0)}
                    </AvatarFallback>
                  )}
                </Avatar>
              </div>
            );
          }}
        />
      </div>
    );
  };
  // card arrangment
  const renderProjectRow = (project: IProjects2Item) => (
    <div key={project.slug} className="cursor-pointer">
      <CardProjectRow
        logo={project.logo}
        name={project.name}
        description={project.description}
        status={project.status}
        progress={project.progress}
        team={project.team}
      />
    </div>
  );

  const EditDialog = () => (
    <Dialog
      open={isEditOpen}
      onOpenChange={(open) => {
        if (!open) setEditingProject(null);
        setIsEditOpen(open);
      }}
    >
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Project</DialogTitle>
          <DialogDescription>
            Update project information below and save.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-3 py-4">
          <div>
            <Label className="text-xs">Project Name</Label>
            <Input
              value={editForm.name}
              onChange={(e) =>
                setEditForm((s) => ({ ...s, name: e.target.value }))
              }
              className="mt-1"
            />
          </div>

          <div>
            <Label className="text-xs">Description</Label>
            <Textarea
              value={editForm.description}
              onChange={(e) =>
                setEditForm((s) => ({ ...s, description: e.target.value }))
              }
              className="mt-1"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-xs">Start Date</Label>
              <Input
                type="date"
                value={editForm.startDate}
                onChange={(e) =>
                  setEditForm((s) => ({ ...s, startDate: e.target.value }))
                }
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-xs">End Date</Label>
              <Input
                type="date"
                value={editForm.endDate}
                onChange={(e) =>
                  setEditForm((s) => ({ ...s, endDate: e.target.value }))
                }
                className="mt-1"
              />
            </div>
          </div>

          <div>
            <Label className="text-xs">Status</Label>
            <Select
              value={editForm.statusLabel}
              onValueChange={(val) =>
                setEditForm((s) => ({ ...s, statusLabel: val }))
              }
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="Upcoming">Upcoming</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => setIsEditOpen(false)}>
            Cancel
          </Button>
          <Button onClick={saveProjectEdits}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );

  return (
    <>
      <div className="flex flex-col gap-5 lg:gap-7.5">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <h3 className="text-lg font-semibold">{projects.length} Projects</h3>
          <ToggleGroup
            type="single"
            variant="outline"
            value={activeView}
            onValueChange={(val) =>
              val && setActiveView(val as 'cards' | 'list')
            }
          >
            <ToggleGroupItem value="cards">
              <LayoutGrid size={16} />
            </ToggleGroupItem>
            <ToggleGroupItem value="list">
              <List size={16} />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        {activeView === 'cards' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {projects.map(renderProjectCard)}
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {projects.map(renderProjectRow)}
          </div>
        )}
      </div>

      <EditDialog />
    </>
  );
};

export default Projects2;
