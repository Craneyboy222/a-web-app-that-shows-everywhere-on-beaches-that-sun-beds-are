import { useState } from 'react';

export const useClipboard = (): [string, (text: string) => void, boolean] => {
  const [clipboard, setClipboard] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const copy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setClipboard(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => console.error('Failed to copy', err));
  };

  return [clipboard, copy, copied];
};