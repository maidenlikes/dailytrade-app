// Hand-written to match supabase/migrations/0001_init.sql.
// If the schema changes, regenerate with `supabase gen types typescript` and
// reconcile with the domain helper types in trade.ts / journal.ts / profile.ts.

export type Direction = 'long' | 'short';
export type TradeStatus = 'open' | 'closed';
export type Mood = 'great' | 'good' | 'neutral' | 'bad' | 'terrible';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string | null;
          display_name: string | null;
          avatar_url: string | null;
          starting_balance: number;
          currency: string;
          bio: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database['public']['Tables']['profiles']['Row']> & {
          id: string;
        };
        Update: Partial<Database['public']['Tables']['profiles']['Row']>;
        Relationships: [];
      };
      trades: {
        Row: {
          id: string;
          user_id: string;
          instrument: string;
          direction: Direction;
          entry_price: number;
          exit_price: number | null;
          position_size: number;
          pnl: number;
          status: TradeStatus;
          entry_time: string;
          exit_time: string | null;
          strategy_tag: string | null;
          notes: string | null;
          screenshot_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database['public']['Tables']['trades']['Row']> & {
          user_id: string;
          instrument: string;
          direction: Direction;
          entry_price: number;
          position_size: number;
          pnl: number;
          entry_time: string;
        };
        Update: Partial<Database['public']['Tables']['trades']['Row']>;
        Relationships: [];
      };
      journal_entries: {
        Row: {
          id: string;
          user_id: string;
          entry_date: string;
          title: string;
          content: string;
          mood: Mood | null;
          linked_trade_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database['public']['Tables']['journal_entries']['Row']> & {
          user_id: string;
          title: string;
          content: string;
        };
        Update: Partial<Database['public']['Tables']['journal_entries']['Row']>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
}
