import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { Input, Textarea } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import type { JournalEntry } from '../../types/journal';

const schema = z.object({
  title: z.string().min(1, 'Wajib diisi'),
  content: z.string().min(1, 'Wajib diisi'),
  mood: z.enum(['great', 'good', 'neutral', 'bad', 'terrible']),
  entry_date: z.string().min(1, 'Wajib diisi'),
});

export type JournalEntryFormValues = z.infer<typeof schema>;

interface JournalEntryFormProps {
  defaultValues?: JournalEntry;
  submitting?: boolean;
  onSubmit: (values: JournalEntryFormValues) => Promise<void>;
}

export function JournalEntryForm({ defaultValues, submitting, onSubmit }: JournalEntryFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<JournalEntryFormValues>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues
      ? {
          title: defaultValues.title,
          content: defaultValues.content,
          mood: defaultValues.mood ?? 'neutral',
          entry_date: defaultValues.entry_date,
        }
      : {
          mood: 'neutral',
          entry_date: format(new Date(), 'yyyy-MM-dd'),
        },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <Input label="Tanggal" type="date" error={errors.entry_date?.message} {...register('entry_date')} />
        <Controller
          control={control}
          name="mood"
          render={({ field }) => (
            <Select label="Mood" {...field}>
              <option value="great">Great</option>
              <option value="good">Good</option>
              <option value="neutral">Neutral</option>
              <option value="bad">Bad</option>
              <option value="terrible">Terrible</option>
            </Select>
          )}
        />
      </div>
      <Input label="Judul" placeholder="Apa yang terjadi hari ini?" error={errors.title?.message} {...register('title')} />
      <Textarea
        label="Cerita / refleksi"
        rows={5}
        placeholder="Tulis pelajaran, insight, atau perasaanmu tentang trading hari ini..."
        error={errors.content?.message}
        {...register('content')}
      />
      <Button type="submit" loading={submitting} className="w-full">
        Simpan jurnal
      </Button>
    </form>
  );
}
