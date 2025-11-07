/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useMemo, useState } from 'react';
import EmojiPicker, { Theme } from 'emoji-picker-react';
import * as Icons from 'lucide-react';
import { Search } from 'lucide-react';
import { HexColorPicker } from 'react-colorful';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface ProjectLogoPickerProps {
  value?: { icon?: string; emoji?: string; color?: string };
  onChange: (v: { icon?: string; emoji?: string; color?: string }) => void;
}

export function ProjectLogoPicker({ value, onChange }: ProjectLogoPickerProps) {
  const [tab, setTab] = useState<'icons' | 'emojis'>('icons');
  const [color, setColor] = useState(value?.color ?? '#3B82F6');
  const [search, setSearch] = useState('');

  // List of Lucide icons (filtered dynamically)
  const icons = useMemo(() => {
    const all = Object.keys(Icons)
      .filter((k) => /^[A-Z]/.test(k))
      .map((k) => ({ name: k, Icon: (Icons as any)[k] }));
    return all.filter((i) =>
      i.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);

  const handleIconSelect = (icon: string) => {
    onChange({ icon, color });
  };

  const handleEmojiSelect = (emoji: string) => {
    onChange({ emoji, color });
  };

  const CurrentIcon = value?.icon ? (Icons as any)[value.icon] : null;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9 rounded-lg border border-border flex items-center justify-center"
        >
          {value?.emoji ? (
            <span className="text-xl">{value.emoji}</span>
          ) : CurrentIcon ? (
            <CurrentIcon style={{ color }} className="w-5 h-5" />
          ) : (
            <Icons.Codesandbox className="w-5 h-5 text-muted-foreground" />
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent
        className="w-[340px] border border-border rounded-lg bg-background shadow-sm p-0"
        align="start"
        sideOffset={6}
      >
        <Tabs
          value={tab}
          onValueChange={(v) => setTab(v as 'icons' | 'emojis')}
          className="w-full"
        >
          <TabsList className="grid grid-cols-2 mb-2 w-full bg-muted rounded-t-lg">
            <TabsTrigger value="icons">Icons</TabsTrigger>
            <TabsTrigger value="emojis">Emojis</TabsTrigger>
          </TabsList>

          {/* COLOR PICKER */}
          <div className="p-3 border-b border-border space-y-2">
            <div className="flex justify-between items-center gap-2">
              {/* Compact palette of preset colors */}
              {[
                '#3B82F6',
                '#22C55E',
                '#FACC15',
                '#FB923C',
                '#EF4444',
                '#8B5CF6',
                '#9CA3AF',
              ].map((preset) => (
                <button
                  key={preset}
                  onClick={() => setColor(preset)}
                  className={cn(
                    'h-5 w-5 rounded-full border border-border hover:scale-110 transition-transform',
                    color === preset && 'ring-2 ring-offset-1 ring-primary',
                  )}
                  style={{ backgroundColor: preset }}
                />
              ))}
              {/* Small picker trigger */}
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    className="h-5 w-5 rounded-full border border-border bg-background flex items-center justify-center text-muted-foreground hover:scale-110 transition-transform"
                    title="Custom color"
                  >
                    🎨
                  </button>
                </PopoverTrigger>
                <PopoverContent className="p-2 w-[180px] border border-border rounded-md bg-background shadow-sm">
                  <HexColorPicker
                    color={color}
                    onChange={setColor}
                    className="h-24 w-full"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* SEARCH BAR */}
          {tab === 'icons' && (
            <div className="relative px-3 mt-3">
              <Search className="absolute left-4 top-3 w-3.5 h-3.5 text-muted-foreground" />
              <Input
                placeholder="Search icons..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 text-xs h-8"
              />
            </div>
          )}

          {/* ICON PICKER */}
          <TabsContent
            value="icons"
            className="max-h-[280px] overflow-y-auto p-3 grid grid-cols-8 gap-2"
          >
            {icons.slice(0, 200).map(({ name, Icon }) => (
              <button
                key={name}
                onClick={() => handleIconSelect(name)}
                className={cn(
                  'flex items-center justify-center h-8 w-8 rounded-md hover:bg-muted',
                  value?.icon === name && 'bg-muted ring-1 ring-primary',
                )}
              >
                <Icon style={{ color }} className="w-4 h-4" />
              </button>
            ))}
          </TabsContent>

          {/* EMOJI PICKER */}
          <TabsContent
            value="emojis"
            className="max-h-[350px] overflow-y-auto p-2"
          >
            <EmojiPicker
              theme={Theme.LIGHT}
              onEmojiClick={(emojiData) => handleEmojiSelect(emojiData.emoji)}
              previewConfig={{ showPreview: false }}
              lazyLoadEmojis
              width="100%"
            />
          </TabsContent>
        </Tabs>
      </PopoverContent>
    </Popover>
  );
}
