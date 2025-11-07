/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { TeamMember } from '@/pages/public-profile/projects/3-columns/components/projects2';
import { Link } from 'react-router';
import { toAbsoluteUrl } from '@/lib/helpers';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface IProjectProps {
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
    group: Array<TeamMember>;
    more?: {
      variant?: string;
      number?: number;
    };
  };
  customTeamRender?: (member: TeamMember, idx: number) => React.ReactNode;
}

const CardProject = ({
  logo,
  name,
  description,
  startDate,
  endDate,
  status,
  progress,
  team,
  customTeamRender,
}: IProjectProps) => {
  return (
    <Card className="p-7.5">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 lg:mb-6">
        <div className="flex items-center justify-center size-[50px] rounded-lg bg-accent/60">
          <img
            src={toAbsoluteUrl(`/media/brand-logos/${logo}`)}
            alt="project-logo"
            className="max-h-[32px]"
          />
        </div>
        <Badge size="lg" variant={status.variant} appearance="light">
          {status.label}
        </Badge>
      </div>

      <div className="flex flex-col mb-3 lg:mb-6">
        <Link
          to="#"
          className="text-lg font-semibold text-foreground hover:text-primary mb-0.5"
        >
          {name}
        </Link>
        <span className="text-sm text-black">{description}</span>
      </div>

      <div className="flex items-center gap-5 mb-3.5 lg:mb-7 text-sm text-muted-foreground">
        <span>
          Start:{' '}
          <span className="font-medium text-foreground">{startDate}</span>
        </span>
        <span>
          End: <span className="font-medium text-foreground">{endDate}</span>
        </span>
      </div>

      <Progress
        value={progress?.value}
        indicatorClassName={progress?.variant}
        className="h-1.5 mb-4 lg:mb-8"
      />

      {/*  Avatars */}
      <div className="flex items-center -space-x-2">
        {team.group.map((member, idx) => {
          if (customTeamRender) {
            return (
              <div key={`${name}-member-${idx}`} className="relative">
                {customTeamRender(member, idx)}
              </div>
            );
          }

          return (
            <Avatar
              key={idx}
              className="size-[32px] rounded-full overflow-hidden border border-border ring-2 ring-background "
            >
              {member.filename ? (
                <AvatarImage
                  src={toAbsoluteUrl(`/media/avatars/${member.filename}`)}
                  className="object-cover rounded-full border-1 border-background hover:z-10"
                />
              ) : (
                <AvatarFallback className="bg-muted text-black font-semibold text-lg">
                  {member.fallback ?? member.name?.charAt(0)}
                </AvatarFallback>
              )}
            </Avatar>
          );
        })}
      </div>
    </Card>
  );
};

export { CardProject, type IProjectProps };
