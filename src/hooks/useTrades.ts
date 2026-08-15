import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from './useAuth';
import type { Trade, TradeFilters, TradeInsert, TradeUpdate } from '../types/trade';

export function useTrades(filters?: TradeFilters) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['trades', user?.id, filters],
    enabled: !!user,
    queryFn: async () => {
      let query = supabase
        .from('trades')
        .select('*')
        .eq('user_id', user!.id)
        .order('entry_time', { ascending: false });

      if (filters?.instrument) query = query.ilike('instrument', `%${filters.instrument}%`);
      if (filters?.direction) query = query.eq('direction', filters.direction);
      if (filters?.strategyTag) query = query.eq('strategy_tag', filters.strategyTag);
      if (filters?.from) query = query.gte('entry_time', filters.from);
      if (filters?.to) query = query.lte('entry_time', filters.to);

      const { data, error } = await query;
      if (error) throw error;
      return data as Trade[];
    },
  });
}

export function useTrade(id?: string) {
  return useQuery({
    queryKey: ['trade', id],
    enabled: !!id,
    queryFn: async () => {
      const { data, error } = await supabase.from('trades').select('*').eq('id', id!).single();
      if (error) throw error;
      return data as Trade;
    },
  });
}

export function useCreateTrade() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (trade: Omit<TradeInsert, 'user_id'>) => {
      const { data, error } = await supabase
        .from('trades')
        .insert({ ...trade, user_id: user!.id })
        .select()
        .single();
      if (error) throw error;
      return data as Trade;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trades', user?.id] });
    },
  });
}

export function useUpdateTrade() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: TradeUpdate }) => {
      const { data, error } = await supabase
        .from('trades')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data as Trade;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['trades', user?.id] });
      queryClient.invalidateQueries({ queryKey: ['trade', data.id] });
    },
  });
}

export function useDeleteTrade() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('trades').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trades', user?.id] });
    },
  });
}
