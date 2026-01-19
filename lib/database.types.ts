export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          username: string
          is_admin: boolean
          created_at: string
        }
        Insert: {
          id: string
          username: string
          is_admin?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          username?: string
          is_admin?: boolean
          created_at?: string
        }
      }
      wars: {
        Row: {
          id: string
          title: string
          theme_prompt: string
          challenge_constraint: string | null
          status: 'draft' | 'submissions_open' | 'voting_open' | 'completed' | 'wildcard'
          submission_deadline: string | null
          voting_deadline: string | null
          winner_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          theme_prompt: string
          challenge_constraint?: string | null
          status?: 'draft' | 'submissions_open' | 'voting_open' | 'completed' | 'wildcard'
          submission_deadline?: string | null
          voting_deadline?: string | null
          winner_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          theme_prompt?: string
          challenge_constraint?: string | null
          status?: 'draft' | 'submissions_open' | 'voting_open' | 'completed' | 'wildcard'
          submission_deadline?: string | null
          voting_deadline?: string | null
          winner_id?: string | null
          created_at?: string
        }
      }
      submissions: {
        Row: {
          id: string
          war_id: string
          user_id: string
          audio_url: string
          title: string
          description: string | null
          vote_count: number
          created_at: string
        }
        Insert: {
          id?: string
          war_id: string
          user_id: string
          audio_url: string
          title: string
          description?: string | null
          vote_count?: number
          created_at?: string
        }
        Update: {
          id?: string
          war_id?: string
          user_id?: string
          audio_url?: string
          title?: string
          description?: string | null
          vote_count?: number
          created_at?: string
        }
      }
      votes: {
        Row: {
          id: string
          submission_id: string
          user_id: string
          critique: string
          created_at: string
        }
        Insert: {
          id?: string
          submission_id: string
          user_id: string
          critique: string
          created_at?: string
        }
        Update: {
          id?: string
          submission_id?: string
          user_id?: string
          critique?: string
          created_at?: string
        }
      }
    }
  }
}
