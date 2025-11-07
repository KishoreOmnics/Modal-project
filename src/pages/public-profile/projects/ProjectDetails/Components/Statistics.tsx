import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

export interface IStatisticsItem {
  number: string;
  label: string;
}
export type IStatisticsItems = Array<IStatisticsItem>;

interface IStatisticsProps {
  items: IStatisticsItem[];
}

const Statistics = ({ items }: IStatisticsProps) => {
  return (
    <Card>
      <CardContent>
        <div className="flex justify-between px-8 py-4 ">
          {items.map((item, index) => (
            <div key={index} className="text-center flex-1">
              <span className="block text-2xl font-semibold text-foreground">
                {item.number}
              </span>
              <span className="text-sm text-muted-foreground">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export { Statistics };
