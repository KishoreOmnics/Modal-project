/* eslint-disable @typescript-eslint/no-unused-vars */
import { Fragment, useState } from 'react';
import { Navbar, NavbarActions } from '@/partials/navbar/navbar';
import { Filter, Search, Users, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Container } from '@/components/common/container';
import { IProjects2Item, Projects2 } from './components';
import { CreateProjectModal } from './CreateProjectModal';

export function ProjectColumn3Page() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  //projects data
  const [projects, setProjects] = useState<IProjects2Item[]>([
    {
      slug: 'om-1',
      logo: 'plurk.svg',
      name: 'OM-1',
      description: 'Real-time photo sharing app',
      startDate: '2025-03-06',
      endDate: '2025-12-21',
      status: { label: 'In Progress', variant: 'primary' },
      progress: { variant: 'bg-primary', value: 55 },
      team: {
        size: 'size-[30px]',
        group: [
          {
            filename: '300-4.png',
            id: '',
          },
          { filename: '300-2.png', id: '' },

          {
            fallback: 'S',
            id: '',
            variant: 'text-primary-foreground ring-background bg-primary',
          },
        ],
      },
    },
    {
      slug: 'tm-2',
      logo: 'telegram.svg',
      name: 'Evolve',
      description: 'Analytics for social campaigns',
      startDate: '2025-02-01',
      endDate: '2025-09-10',
      status: { label: 'Completed', variant: 'success' },
      progress: { variant: 'bg-success', value: 100 },
      team: {
        size: 'size-[30px]',
        group: [
          {
            filename: '300-1.png',
            id: '',
          },
          {
            filename: '300-3.png',
            id: '',
          },
        ],
      },
    },
  ]);
  //existing dummy data
  const existingMembers = [
    { filename: '300-1.png', name: 'Kishore' },
    { filename: '300-2.png', name: 'Rahul' },
    { filename: '300-3.png', name: 'Ramu' },
    {
      fallback: 'S',
      name: 'Sam',
      variant: 'text-primary-foreground ring-background bg-primary',
    },
  ];

  const handleAddProject = (project: IProjects2Item) => {
    setProjects((prev) => [...prev, project]);
  };

  return (
    <Fragment>
      <Container>
        <Navbar>
          <div />

          {/* seach and create buttons */}
          <NavbarActions>
            <div className="relative">
              <Search className="size-4 text-muted-foreground absolute start-3 top-1/2 -translate-y-1/2" />
              <Input
                placeholder="Search Projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="ps-9 w-40"
              />
              {searchQuery && (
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
                  <Filter /> Filters
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-fit" align="start">
                <div className="text-sm text-muted-foreground p-2">
                  No filters added yet
                </div>
              </PopoverContent>
            </Popover> */}

            <Button onClick={() => setIsOpen(true)}>
              <Users /> Create Project
            </Button>
          </NavbarActions>
        </Navbar>
      </Container>

      <Container>
        <Projects2 projects={projects} setProjects={setProjects} />
      </Container>

      <CreateProjectModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onAddProject={handleAddProject}
        existingMembers={existingMembers}
      />
    </Fragment>
  );
}
