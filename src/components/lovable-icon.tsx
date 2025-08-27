import { Cpu } from 'lucide-react';

export default function LovableIcon({ className }: { className?: string }) {
  return (
    <span className={`inline-block h-8 w-8 ${className}`}>
        <Cpu className="h-8 w-8 text-primary" />
    </span>
  );
}
