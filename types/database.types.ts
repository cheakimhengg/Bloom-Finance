export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          user_id: string;
          display_name: string | null;
          currency: string;
          onboarding_completed: boolean;
          subscription_tier: 'free' | 'premium';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          display_name?: string | null;
          currency?: string;
          onboarding_completed?: boolean;
          subscription_tier?: 'free' | 'premium';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          display_name?: string | null;
          currency?: string;
          onboarding_completed?: boolean;
          subscription_tier?: 'free' | 'premium';
          created_at?: string;
          updated_at?: string;
        };
      };
      categories: {
        Row: {
          id: string;
          name: string;
          emoji: string;
          color: string;
          is_default: boolean;
          user_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          emoji: string;
          color: string;
          is_default?: boolean;
          user_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          emoji?: string;
          color?: string;
          is_default?: boolean;
          user_id?: string | null;
          created_at?: string;
        };
      };
      bank_accounts: {
        Row: {
          id: string;
          user_id: string;
          plaid_item_id: string;
          plaid_access_token: string;
          institution_name: string;
          account_name: string;
          account_type: string;
          last_synced_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          plaid_item_id: string;
          plaid_access_token: string;
          institution_name: string;
          account_name: string;
          account_type: string;
          last_synced_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          plaid_item_id?: string;
          plaid_access_token?: string;
          institution_name?: string;
          account_name?: string;
          account_type?: string;
          last_synced_at?: string | null;
          created_at?: string;
        };
      };
      transactions: {
        Row: {
          id: string;
          user_id: string;
          amount: number;
          merchant_name: string;
          category_id: string | null;
          date: string;
          note: string | null;
          source: 'manual' | 'plaid';
          plaid_transaction_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          amount: number;
          merchant_name: string;
          category_id?: string | null;
          date: string;
          note?: string | null;
          source?: 'manual' | 'plaid';
          plaid_transaction_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          amount?: number;
          merchant_name?: string;
          category_id?: string | null;
          date?: string;
          note?: string | null;
          source?: 'manual' | 'plaid';
          plaid_transaction_id?: string | null;
          created_at?: string;
        };
      };
      goals: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          goal_type: string;
          target_amount: number;
          current_amount: number;
          journey_theme: 'money_tree' | 'dream_island' | 'rocket';
          deadline: string | null;
          completed: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          goal_type: string;
          target_amount: number;
          current_amount?: number;
          journey_theme: 'money_tree' | 'dream_island' | 'rocket';
          deadline?: string | null;
          completed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          goal_type?: string;
          target_amount?: number;
          current_amount?: number;
          journey_theme?: 'money_tree' | 'dream_island' | 'rocket';
          deadline?: string | null;
          completed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      badges: {
        Row: {
          id: string;
          user_id: string;
          badge_type: string;
          earned_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          badge_type: string;
          earned_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          badge_type?: string;
          earned_at?: string;
        };
      };
      tips: {
        Row: {
          id: string;
          user_id: string;
          content: string;
          tip_type: 'spending_insight' | 'savings_idea' | 'goal_encouragement';
          viewed: boolean;
          helpful: boolean | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          content: string;
          tip_type: 'spending_insight' | 'savings_idea' | 'goal_encouragement';
          viewed?: boolean;
          helpful?: boolean | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          content?: string;
          tip_type?: 'spending_insight' | 'savings_idea' | 'goal_encouragement';
          viewed?: boolean;
          helpful?: boolean | null;
          created_at?: string;
        };
      };
      bills: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          total_amount: number;
          line_items: Json;
          participants: Json;
          share_token: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          total_amount: number;
          line_items: Json;
          participants: Json;
          share_token: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          total_amount?: number;
          line_items?: Json;
          participants?: Json;
          share_token?: string;
          created_at?: string;
        };
      };
      subscriptions: {
        Row: {
          id: string;
          user_id: string;
          stripe_customer_id: string | null;
          stripe_subscription_id: string | null;
          tier: 'free' | 'premium';
          status: 'active' | 'canceled' | 'past_due';
          current_period_end: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          tier?: 'free' | 'premium';
          status?: 'active' | 'canceled' | 'past_due';
          current_period_end?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          tier?: 'free' | 'premium';
          status?: 'active' | 'canceled' | 'past_due';
          current_period_end?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}
