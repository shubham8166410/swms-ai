import { z } from 'zod';
import { TRADE_IDS } from '@/lib/constants/trades';
import { AUSTRALIAN_STATES } from '@/lib/constants/states';

export const SwmsRequestSchema = z.object({
  tradeType: z
    .string()
    .refine((val) => TRADE_IDS.includes(val), {
      message: `Trade type must be one of: ${TRADE_IDS.join(', ')}`,
    }),
  jobDescription: z
    .string()
    .min(20, 'Job description must be at least 20 characters')
    .max(2000, 'Job description must be at most 2000 characters'),
  state: z.enum(AUSTRALIAN_STATES as [string, ...string[]] as ['NSW', 'VIC', 'QLD', 'WA', 'SA']),
  siteAddress: z.string().min(5, 'Site address must be at least 5 characters').max(300),
  companyName: z.string().max(200).optional(),
  abn: z
    .string()
    .regex(/^\d{11}$/, 'ABN must be 11 digits (no spaces)')
    .optional(),
});

export type SwmsRequest = z.infer<typeof SwmsRequestSchema>;
