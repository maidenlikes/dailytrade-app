import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { format } from 'date-fns';
import { formatSignedCurrency } from '../../lib/currency';
import type { EquityPoint } from '../../lib/equityCurve';

interface EquityCurveChartProps {
  data: EquityPoint[];
  startingBalance: number;
  currency: string;
}

function CurveTooltip({
  active,
  payload,
  currency,
}: {
  active?: boolean;
  payload?: Array<{ payload: EquityPoint }>;
  currency: string;
}) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="rounded-lg border border-border bg-surface px-3 py-2 text-xs shadow-lg">
      <p className="text-ink-muted">{format(new Date(point.date), 'd MMM yyyy, HH:mm')}</p>
      <p className="font-semibold text-ink">
        Balance: {formatSignedCurrency(point.balance, currency).replace('+', '')}
      </p>
      <p className={point.pnl >= 0 ? 'text-good-text' : 'text-critical'}>
        {formatSignedCurrency(point.pnl, currency)}
      </p>
    </div>
  );
}

export function EquityCurveChart({ data, startingBalance, currency }: EquityCurveChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border border-border bg-surface text-sm text-ink-muted">
        Belum ada trade closed untuk ditampilkan di grafik.
      </div>
    );
  }

  const last = data[data.length - 1];

  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="text-sm font-semibold text-ink">Equity curve</h3>
        <p className={`text-sm font-semibold ${last.balance >= startingBalance ? 'text-good-text' : 'text-critical'}`}>
          {formatSignedCurrency(last.balance, currency).replace('+', '')}
        </p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="equityFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.12} />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="0" />
          <XAxis
            dataKey="date"
            tickFormatter={(value: string) => format(new Date(value), 'd MMM')}
            tick={{ fill: 'var(--ink-faint)', fontSize: 11 }}
            axisLine={{ stroke: 'var(--border)' }}
            tickLine={false}
            minTickGap={32}
          />
          <YAxis
            tick={{ fill: 'var(--ink-faint)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={48}
            tickFormatter={(value: number) =>
              Intl.NumberFormat('id-ID', { notation: 'compact' }).format(value)
            }
          />
          <ReferenceLine
            y={startingBalance}
            stroke="var(--ink-faint)"
            strokeDasharray="4 4"
            label={{
              value: 'Modal awal',
              position: 'insideBottomLeft',
              fill: 'var(--ink-faint)',
              fontSize: 11,
            }}
          />
          <Tooltip content={<CurveTooltip currency={currency} />} cursor={{ stroke: 'var(--border)' }} />
          <Area
            type="monotone"
            dataKey="balance"
            stroke="var(--accent)"
            strokeWidth={2}
            fill="url(#equityFill)"
            dot={false}
            activeDot={{ r: 4, stroke: 'var(--surface)', strokeWidth: 2, fill: 'var(--accent)' }}
          />
          <ReferenceDot
            x={last.date}
            y={last.balance}
            r={4}
            stroke="var(--surface)"
            strokeWidth={2}
            fill="var(--accent)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
