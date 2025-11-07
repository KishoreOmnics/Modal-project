import React from 'react';
import { useLocation } from 'react-router-dom';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { PROJECTS } from './Components/DummyData';
import { Statistics } from './Components/Statistics';
import { TaskCard } from './Components/TaskCard';

const categoryBorders: Record<string, string> = {
  completed: 'border-l-4 border-l-success',
  inProgress: 'border-l-4 border-l-warning',
  pending: 'border-l-4 border-l-danger',
  review: 'border-l-4 border-l-purple-500',
};

const ProjectDetailsPage = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const slug = params.get('slug');

  const project = PROJECTS.find((p) => p.id === slug);

  if (!project) {
    return <div className="p-6 text-lg font-semibold">Project not found</div>;
  }

  return (
    <div className="space-y-8 p-6">
      <h2 className="text-2xl font-semibold tracking-tight text-gray-800">
        {project.name}
      </h2>

      <Statistics items={project.statistics} />

      <Accordion type="multiple" className="space-y-6 mt-6">
        {Object.entries(project.tasks).map(([category, tasks]) => {
          const borderClass =
            categoryBorders[category] || 'border-l-4 border-l-muted';
          return (
            <AccordionItem
              key={category}
              value={category}
              className={`rounded-xl border border-border bg-card shadow-sm ${borderClass}`}
            >
              {/* Category Header */}
              <AccordionTrigger className="px-5 py-4 text-lg font-semibold capitalize flex justify-between items-center hover:bg-muted/30 transition-all">
                <div className="flex justify-between w-full">
                  <span>{category.replace(/([A-Z])/g, ' $1')}</span>
                  <span className="text-sm text-muted-foreground">
                    {tasks.length} Tasks
                  </span>
                </div>
              </AccordionTrigger>

              {/* Category Content */}
              <AccordionContent className="bg-background px-5 pb-4">
                {/* Table Header */}
                <div
                  className="grid grid-cols-[2fr_1.2fr_1.2fr_1fr_1fr] 
  text-xs font-semibold uppercase text-gray-500 
  border-b border-border pb-2 tracking-wide"
                >
                  <div>Name</div>
                  <div>Assignee</div>
                  <div>Due Date</div>
                  <div>Priority</div>
                  <div>Status</div>
                </div>

                {/* Task Rows */}
                <div className="divide-y divide-border mt-1">
                  {tasks.map((task, index) => (
                    <div key={index} className="py-2">
                      <TaskCard {...task} />
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
};

export default ProjectDetailsPage;
