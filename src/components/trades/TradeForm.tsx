import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { Input, Textarea } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { ScreenshotUploader } from './ScreenshotUploader';
import type { Trade } from '../../types/trade';

const schema = z.object({
  instrument: z.string().min(1, 'Wajib diisi'),
  direction: z.enum(['long', 'short']),
  entry_price: z
    .string()
    .min(1, 'Wajib diisi')
    .transform(Number)
    .refine((v) => !Number.isNaN(v), 'Harus berupa angka'),
  exit_price: z.string().optional().transform((v) => (v ? Number(v) : undefined)),
  position_size: z
    .string()
    .min(1, 'Wajib diisi')
    .transform(Number)
    .refine((v) => !Number.isNaN(v) && v > 0, 'Harus lebih dari 0'),
  pnl: z
    .string()
    .min(1, 'Wajib diisi')
    .transform(Number)
    .refine((v) => !Number.isNaN(v), 'Harus berupa angka'),
  status: z.enum(['open', 'closed']),
  entry_time: z.string().min(1, 'Wajib diisi'),
  exit_time: z.string().optional(),
  strategy_tag: z.string().optional(),
  notes: z.string().optional(),
});

// The form's raw field shape (what the HTML inputs hold, pre-parse).
type TradeFormInput = z.input<typeof schema>;

// The form's parsed output (what onSubmit receives).
export type TradeFormValues = z.output<typeof schema>;

function toLocalDateTimeInput(iso: string | null | undefined) {
  if (!iso) return '';
  return format(new Date(iso), "yyyy-MM-dd'T'HH:mm");
}

interface TradeFormProps {
  defaultValues?: Trade;
  submitting?: boolean;
  onSubmit: (values: TradeFormValues, screenshotPath: string | null) => Promise<void>;
}

export function TradeForm({ defaultValues, submitting, onSubmit }: TradeFormProps) {
  const [screenshotPath, setScreenshotPath] = useState<string | null>(
    defaultValues?.screenshot_url ?? null
  );

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<TradeFormInput, unknown, TradeFormValues>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues
      ? {
          instrument: defaultValues.instrument,
          direction: defaultValues.direction,
          entry_price: String(defaultValues.entry_price),
          exit_price: defaultValues.exit_price != null ? String(defaultValues.exit_price) : '',
          position_size: String(defaultValues.position_size),
          pnl: String(defaultValues.pnl),
          status: defaultValues.status,
          entry_time: toLocalDateTimeInput(defaultValues.entry_time),
          exit_time: toLocalDateTimeInput(defaultValues.exit_time),
          strategy_tag: defaultValues.strategy_tag ?? '',
          notes: defaultValues.notes ?? '',
        }
      : {
          direction: 'long',
          status: 'closed',
          entry_time: toLocalDateTimeInput(new Date().toISOString()),
        },
  });

  const status = watch('status');

  return (
    <form
      onSubmit={handleSubmit((values) => onSubmit(values, screenshotPath))}
      className="flex flex-col gap-4"
    >
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Instrumen"
          placeholder="EUR/USD, BTC/USDT, ..."
          error={errors.instrument?.message}
          {...register('instrument')}
        />
        <Controller
          control={control}
          name="direction"
          render={({ field }) => (
            <Select label="Arah" {...field}>
              <option value="long">Long</option>
              <option value="short">Short</option>
            </Select>
          )}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Entry price"
          type="number"
          step="any"
          error={errors.entry_price?.message}
          {...register('entry_price')}
        />
        <Input
          label="Exit price"
          type="number"
          step="any"
          error={errors.exit_price?.message}
          {...register('exit_price')}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Position size"
          type="number"
          step="any"
          error={errors.position_size?.message}
          {...register('position_size')}
        />
        <Input
          label="P/L (realized)"
          type="number"
          step="any"
          error={errors.pnl?.message}
          {...register('pnl')}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <Select label="Status" {...field}>
              <option value="closed">Closed</option>
              <option value="open">Open</option>
            </Select>
          )}
        />
        <Input label="Strategi (opsional)" placeholder="Scalping, Breakout, ..." {...register('strategy_tag')} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Waktu entry"
          type="datetime-local"
          error={errors.entry_time?.message}
          {...register('entry_time')}
        />
        {status === 'closed' && (
          <Input label="Waktu exit" type="datetime-local" {...register('exit_time')} />
        )}
      </div>

      <Textarea label="Catatan (opsional)" rows={3} {...register('notes')} />

      <ScreenshotUploader path={screenshotPath} onChange={setScreenshotPath} />

      <Button type="submit" loading={submitting} className="mt-2 w-full">
        Simpan trade
      </Button>
    </form>
  );
}
