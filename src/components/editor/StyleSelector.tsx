'use client';

import type { UnicodeStyle } from '@/core/converter/unicode-formatter';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Type } from 'lucide-react';

interface StyleSelectorProps {
  value: UnicodeStyle;
  onChange: (style: UnicodeStyle) => void;
}

const STYLE_OPTIONS: Array<{ value: UnicodeStyle; label: string; example: string }> = [
  { value: 'sans-serif', label: 'Sans Serif', example: '𝗔𝗕𝗖' },
  { value: 'serif', label: 'Serif', example: '𝐀𝐁𝐂' },
  { value: 'script', label: 'Script', example: '𝓐𝓑𝓒' },
];

export function StyleSelector({ value, onChange }: StyleSelectorProps) {
  const currentStyle = STYLE_OPTIONS.find(opt => opt.value === value);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 sm:gap-2 w-full sm:w-auto justify-start"
          aria-label="Select Unicode style"
        >
          <Type className="h-3.5 w-3.5 shrink-0" />
          <span className="text-xs sm:text-sm truncate">{currentStyle?.label}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-[200px]">
        {STYLE_OPTIONS.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => onChange(option.value)}
            className="flex items-center justify-between gap-3"
          >
            <span className="flex items-center gap-2 min-w-0">
              {option.value === value && (
                <span className="w-1.5 h-1.5 rounded-full bg-violet-600 shrink-0" />
              )}
              <span className={`truncate ${option.value === value ? 'font-medium' : ''}`}>
                {option.label}
              </span>
            </span>
            <span className="text-sm shrink-0" style={{ fontFamily: 'system-ui' }}>
              {option.example}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
