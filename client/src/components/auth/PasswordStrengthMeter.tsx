import { Check, X } from 'lucide-react';
import { usePasswordStrength } from '@/hooks/usePasswordStrength';
import { cn } from '@/lib/utils';

interface PasswordStrengthMeterProps {
  password: string;
  showRequirements?: boolean;
}

export function PasswordStrengthMeter({
  password,
  showRequirements = true,
}: PasswordStrengthMeterProps) {
  const strength = usePasswordStrength(password);

  if (!password) return null;

  return (
    <div className="space-y-3 animate-fade-in">
      {/* Strength Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Password strength</span>
          <span
            className={cn(
              'text-xs font-medium',
              strength.score <= 1 && 'text-red-400',
              strength.score === 2 && 'text-orange-400',
              strength.score === 3 && 'text-yellow-400',
              strength.score >= 4 && 'text-emerald-400',
            )}
          >
            {strength.label}
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
          <div
            className={cn(
              'h-full rounded-full transition-all duration-500 ease-out',
              strength.color,
            )}
            style={{ width: `${strength.percentage}%` }}
          />
        </div>
      </div>

      {/* Requirements Checklist */}
      {showRequirements && (
        <div className="grid grid-cols-1 gap-1">
          {strength.requirements.map((req) => (
            <div
              key={req.key}
              className={cn(
                'flex items-center gap-2 text-xs transition-colors duration-300',
                req.met ? 'text-emerald-400' : 'text-muted-foreground',
              )}
            >
              {req.met ? (
                <Check className="size-3 shrink-0" />
              ) : (
                <X className="size-3 shrink-0" />
              )}
              <span>{req.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
