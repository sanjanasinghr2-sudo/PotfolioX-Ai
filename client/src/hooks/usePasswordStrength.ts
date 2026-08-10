import { useMemo } from 'react';
import { PASSWORD_REQUIREMENTS } from '@/constants';

export interface PasswordStrength {
  score: number; // 0-5
  label: string;
  color: string;
  percentage: number;
  requirements: Array<{
    key: string;
    label: string;
    met: boolean;
  }>;
}

export function usePasswordStrength(password: string): PasswordStrength {
  return useMemo(() => {
    if (!password) {
      return {
        score: 0,
        label: '',
        color: '',
        percentage: 0,
        requirements: PASSWORD_REQUIREMENTS.map((req) => ({
          key: req.key,
          label: req.label,
          met: false,
        })),
      };
    }

    const requirements = PASSWORD_REQUIREMENTS.map((req) => ({
      key: req.key,
      label: req.label,
      met: req.regex.test(password),
    }));

    const score = requirements.filter((r) => r.met).length;

    const strengthMap: Record<number, { label: string; color: string }> = {
      0: { label: 'Very Weak', color: 'bg-red-500' },
      1: { label: 'Weak', color: 'bg-red-400' },
      2: { label: 'Fair', color: 'bg-orange-400' },
      3: { label: 'Good', color: 'bg-yellow-400' },
      4: { label: 'Strong', color: 'bg-emerald-400' },
      5: { label: 'Excellent', color: 'bg-emerald-500' },
    };

    const { label, color } = strengthMap[score] || strengthMap[0];

    return {
      score,
      label,
      color,
      percentage: (score / 5) * 100,
      requirements,
    };
  }, [password]);
}
