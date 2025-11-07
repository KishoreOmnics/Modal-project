/* eslint-disable @typescript-eslint/no-unused-vars */

import React, { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export const TaskCard = ({
  name,
  createdBy,
  status: initialStatus,
  assignees,
  priority,
}) => {
  const [status, setStatus] = useState(initialStatus);

  const statusColors = {
    'to-do': 'bg-gray-100 text-gray-600 border-gray-200',
    'in-progress': 'bg-yellow-100 text-yellow-700 border-yellow-200',
    review: 'bg-blue-100 text-blue-700 border-blue-200',
    completed: 'bg-green-100 text-green-700 border-green-200',
  };

  const priorityColors = {
    High: 'bg-red-100 text-red-600 border-red-200',
    Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    Low: 'bg-gray-100 text-gray-600 border-gray-200',
  };

  return (
    <div className="grid grid-cols-[2fr_1.2fr_1.2fr_1fr_1fr] items-center py-3 hover:bg-muted/40 transition-colors px-2 rounded-md">
      <div className="flex flex-col">
        <span className="font-medium text-gray-800">{name}</span>
        <span className="text-xs text-gray-500 mt-0.5">
          Created by {createdBy}
        </span>
      </div>

      {/* Assignees */}
      <div className="flex items-center gap-1">
        {assignees?.length ? (
          <div className="flex -space-x-2">
            {assignees.map((member, idx) => (
              <Avatar key={idx} className="w-6 h-6 border-2 border-white">
                {member.filename ? (
                  <AvatarImage src={member.filename} />
                ) : (
                  <AvatarFallback className="text-xs bg-muted">
                    {member.fallback}
                  </AvatarFallback>
                )}
              </Avatar>
            ))}
          </div>
        ) : (
          <span className="text-muted-foreground text-xs">Unassigned</span>
        )}
      </div>

      <div className="text-sm text-gray-600">March 18 – 09:00AM</div>

      {/* Priority */}
      <div>
        <Badge
          variant="secondary"
          className={`border ${priorityColors[priority]}`}
        >
          {priority} Priority
        </Badge>
      </div>

      {/* Status Dropdown */}
      <div>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-[130px] h-8 text-sm bg-white border-gray-200">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="to-do" className="bg-amber-300">
              To Do
            </SelectItem>
            <SelectItem value="in-progress" className="bg-slate-300">
              In Progress
            </SelectItem>
            <SelectItem value="review" className="bg-blue-400">
              Review
            </SelectItem>
            <SelectItem value="completed" className="bg-green-400">
              Completed
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
