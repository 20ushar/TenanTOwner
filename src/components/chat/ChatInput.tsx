import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { SendHorizonal } from 'lucide-react';

interface ChatInputProps {
  onSubmit: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function ChatInput({ onSubmit, disabled, placeholder = "Type your answer..." }: ChatInputProps) {
  const [val, setVal] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (val.trim()) {
      onSubmit(val.trim());
      setVal('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 p-4 w-full bg-white/80">
      <input 
        className="flex-1 px-5 py-3 text-[15px] bg-neutral-100 border border-transparent rounded-[24px] focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:bg-white transition-all duration-200 placeholder-neutral-400 disabled:opacity-50 disabled:bg-neutral-50 shadow-inner shadow-neutral-200/50" 
        value={val}
        onChange={e => setVal(e.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        autoComplete="off"
      />
      <Button 
        type="submit" 
        disabled={!val.trim() || disabled} 
        className="rounded-full w-[48px] h-[48px] p-0 flex items-center justify-center shadow-md bg-primary-600 hover:bg-primary-700 transition-all duration-200 disabled:shadow-none shrink-0"
        aria-label="Send message"
      >
        <SendHorizonal size={18} className="ml-0.5" />
      </Button>
    </form>
  );
}
