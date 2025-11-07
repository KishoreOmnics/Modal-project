'use client';

import { useState } from 'react';
import { ArrowUpNarrowWideIcon } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Container } from '@/components/common/container';

const DashboardOverviewCard = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const data = [
    { name: 'Upcoming', value: 5, color: '#FFC700' },
    { name: 'In Progress', value: 6, color: '#009EF7' },
    { name: 'Completed', value: 7, color: '#50CD89' },
  ];

  const total = data.reduce((sum, d) => sum + d.value, 0);

  const topContributors = [
    { src: '/media/avatars/300-1.jpg', name: 'Alice' },
    { src: '/media/avatars/300-2.jpg', name: 'Brian' },
    { src: '/media/avatars/300-3.jpg', name: 'Catherine' },
    { src: '/media/avatars/300-4.jpg', name: 'David' },
  ];

  return (
    <Container>
      <Card className="rounded-2xl mb-6">
        <CardContent className="flex flex-wrap items-center justify-between gap-6 py-6 lg:py-8 px-6 lg:px-10">
          {/* --- Left Section --- */}
          <div className="flex flex-col flex-1 min-w-[280px]">
            <div className="flex items-center gap-4 mb-3">
              <Avatar className="h-16 w-16 lg:h-20 lg:w-20">
                <AvatarImage src="/media/avatars/300-1.jpg" alt="Admin" />
                <AvatarFallback>Avatar</AvatarFallback>
              </Avatar>

              <div>
                <h2 className="text-xl font-semibold text-foreground leading-tight">
                  Projects Overview
                </h2>
                <p className="text-sm text-muted-foreground mb-2 max-w-[260px]">
                  Monitor team progress and manage projects effectively.
                </p>

                <div className="flex flex-wrap gap-4 text-md font-medium mb-2">
                  <span className="text-foreground">
                    <strong>{total}</strong> Total
                  </span>
                  {data.map((item) => (
                    <span
                      key={item.name}
                      className="flex items-center gap-1"
                      style={{ color: item.color }}
                    >
                      <strong>{item.value}</strong> {item.name}
                    </span>
                  ))}
                </div>

                {/* Trends directly below */}
                <div className="text-[14px] text-muted-foreground mb-1">
                  <span className=" text-green-500">
                    <ArrowUpNarrowWideIcon /> 3 Projects completed this
                    year{' '}
                  </span>
                  <span className="font-semibold text-green-500 ">(+20%)</span>
                </div>
                <div className="text-md text-blue-400 mb-2 font-semibold">
                  236 professionals total
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-s text-muted-foreground  mr-3">
                      Top contributors
                    </span>
                    {topContributors.map((member, idx) => (
                      <Avatar
                        key={idx}
                        className="h-7 w-7 border border-background -ml-3 first:ml-0"
                        title={member.name}
                      >
                        <AvatarImage src={member.src} alt={member.name} />
                        <AvatarFallback className="text-[13px]">
                          {member.name[0]}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/*  Chart  */}
          <div className="flex flex-col items-center justify-center min-w-[180px] sm:min-w-[220px] md:min-w-[240px]">
            <div className="relative w-[120px] h-[120px] sm:w-[140px] sm:h-[140px] md:w-[160px] md:h-[160px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart onMouseLeave={() => setActiveIndex(null)}>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                    stroke="none"
                    onMouseEnter={(_, index) => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                        strokeWidth={activeIndex === index ? 3 : 2}
                        opacity={
                          activeIndex === null || activeIndex === index
                            ? 1
                            : 0.6
                        }
                        className="transition-all duration-150"
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    cursor={false}
                    isAnimationActive={false}
                    wrapperStyle={{ pointerEvents: 'none', zIndex: 9999 }}
                    content={({ active, payload, coordinate }) => {
                      if (active && payload && payload.length && coordinate) {
                        const item = payload[0].payload;
                        const percent = ((item.value / total) * 100).toFixed(1);

                        return (
                          <div
                            className="absolute z-50 text-[11px] px-2 py-1 rounded-md shadow-md border border-border/40 bg-background/95 text-foreground font-medium whitespace-nowrap"
                            style={{
                              left: coordinate.x + 10,
                              top: coordinate.y - 20,
                              transform: 'translate(-50%, -100%)',
                            }}
                          >
                            {item.name}: <strong>{item.value}</strong> (
                            {percent}
                            %)
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mt-4 text-xs sm:text-sm">
              {data.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </Container>
  );
};

export default DashboardOverviewCard;

{
  /* <div className="flex items-center -space-x-2">
  {team.group.map((member, idx) => (
    <Avatar
      key={idx}
      className="size-[32px] rounded-full overflow-hidden border border-border ring-2 ring-background bg-muted"
    >
      {member.filename ? (
        <AvatarImage
          src={toAbsoluteUrl(`/media/avatars/${member.filename}`)}
          className="object-cover rounded-full"
        />
      ) : (
        <AvatarFallback className="bg-muted text-black font-semibold text-sm">
          {member.fallback ?? member.name?.charAt(0)}
        </AvatarFallback>
      )}
    </Avatar>
  ))}

  <button
    type="button"
    className="size-[32px] flex items-center justify-center rounded-full border border-dashed border-muted-foreground/30 bg-muted text-black hover:bg-accent/50 hover:shadow-sm cursor-pointer transition focus-visible:outline-none"
  >
    +
  </button>
</div>; */
}
