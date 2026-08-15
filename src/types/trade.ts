import type { Database } from './database.types';

export type Trade = Database['public']['Tables']['trades']['Row'];
export type TradeInsert = Database['public']['Tables']['trades']['Insert'];
export type TradeUpdate = Database['public']['Tables']['trades']['Update'];

export interface TradeFilters {
  instrument?: string;
  direction?: Trade['direction'];
  strategyTag?: string;
  from?: string;
  to?: string;
}
