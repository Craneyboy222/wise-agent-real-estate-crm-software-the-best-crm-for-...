import { useState } from 'react';

export const useClipboard = () => {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };

  return { copiedText, copy };
};