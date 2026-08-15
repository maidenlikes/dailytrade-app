import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import type { TradeFilters as TradeFiltersValue } from '../../types/trade';

interface TradeFiltersProps {
  value: TradeFiltersValue;
  onChange: (value: TradeFiltersValue) => void;
}

export function TradeFilters({ value, onChange }: TradeFiltersProps) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <Input
        placeholder="Cari instrumen..."
        value={value.instrument ?? ''}
        onChange={(e) => onChange({ ...value, instrument: e.target.value || undefined })}
      />
      <Select
        value={value.direction ?? ''}
        onChange={(e) =>
          onChange({ ...value, direction: (e.target.value || undefined) as 'long' | 'short' | undefined })
        }
      >
        <option value="">Semua arah</option>
        <option value="long">Long</option>
        <option value="short">Short</option>
      </Select>
      <Input
        type="date"
        value={value.from ?? ''}
        onChange={(e) => onChange({ ...value, from: e.target.value || undefined })}
      />
      <Input
        type="date"
        value={value.to ?? ''}
        onChange={(e) => onChange({ ...value, to: e.target.value || undefined })}
      />
    </div>
  );
}
