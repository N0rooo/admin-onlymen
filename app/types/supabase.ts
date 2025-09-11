export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      admin: {
        Row: {
          id: number;
          user_id: string;
        };
        Insert: {
          id?: number;
          user_id: string;
        };
        Update: {
          id?: number;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'admin_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      chat: {
        Row: {
          created_at: string;
          creator_id: string;
          id: number;
          other_user_id: string;
        };
        Insert: {
          created_at?: string;
          creator_id: string;
          id?: number;
          other_user_id: string;
        };
        Update: {
          created_at?: string;
          creator_id?: string;
          id?: number;
          other_user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'chat_creator_id_fkey';
            columns: ['creator_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'chat_other_user_id_fkey';
            columns: ['other_user_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      creator_demand: {
        Row: {
          autorisation_url: string | null;
          avatar_url: string | null;
          banner_url: string | null;
          country: string | null;
          created_at: string;
          description: string | null;
          email: string;
          firstname: string | null;
          has_agency: boolean;
          id: number;
          identity_agency_url: string | null;
          identity_url: string | null;
          lastname: string | null;
          status: Database['public']['Enums']['demand_status'] | null;
          tel: string | null;
          user_id: string;
          username: string;
        };
        Insert: {
          autorisation_url?: string | null;
          avatar_url?: string | null;
          banner_url?: string | null;
          country?: string | null;
          created_at?: string;
          description?: string | null;
          email: string;
          firstname?: string | null;
          has_agency?: boolean;
          id?: number;
          identity_agency_url?: string | null;
          identity_url?: string | null;
          lastname?: string | null;
          status?: Database['public']['Enums']['demand_status'] | null;
          tel?: string | null;
          user_id: string;
          username: string;
        };
        Update: {
          autorisation_url?: string | null;
          avatar_url?: string | null;
          banner_url?: string | null;
          country?: string | null;
          created_at?: string;
          description?: string | null;
          email?: string;
          firstname?: string | null;
          has_agency?: boolean;
          id?: number;
          identity_agency_url?: string | null;
          identity_url?: string | null;
          lastname?: string | null;
          status?: Database['public']['Enums']['demand_status'] | null;
          tel?: string | null;
          user_id?: string;
          username?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'creator_demand_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: true;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      creator_needs: {
        Row: {
          created_at: string;
          creator_id: string | null;
          id: number;
          user_need: string | null;
        };
        Insert: {
          created_at?: string;
          creator_id?: string | null;
          id?: number;
          user_need?: string | null;
        };
        Update: {
          created_at?: string;
          creator_id?: string | null;
          id?: number;
          user_need?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'creator_needs_creator_id_fkey';
            columns: ['creator_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      favorite_account: {
        Row: {
          created_at: string;
          creator_id: string;
          id: number;
          subscriber_id: string;
        };
        Insert: {
          created_at?: string;
          creator_id: string;
          id?: number;
          subscriber_id: string;
        };
        Update: {
          created_at?: string;
          creator_id?: string;
          id?: number;
          subscriber_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'favorite_account_creator_id_fkey';
            columns: ['creator_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'favorite_account_subscriber_id_fkey';
            columns: ['subscriber_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      favorite_post: {
        Row: {
          created_at: string;
          id: number;
          post_id: number | null;
          profil_id: string | null;
        };
        Insert: {
          created_at?: string;
          id?: number;
          post_id?: number | null;
          profil_id?: string | null;
        };
        Update: {
          created_at?: string;
          id?: number;
          post_id?: number | null;
          profil_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'favorite_post_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'post';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'favorite_post_profil_id_fkey';
            columns: ['profil_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      messages: {
        Row: {
          chat_id: number | null;
          content: string;
          created_at: string | null;
          file_name: string | null;
          id: number;
          is_read: boolean | null;
          receiver_id: string | null;
          sender_id: string | null;
          type: string;
          updated_at: string | null;
        };
        Insert: {
          chat_id?: number | null;
          content: string;
          created_at?: string | null;
          file_name?: string | null;
          id?: number;
          is_read?: boolean | null;
          receiver_id?: string | null;
          sender_id?: string | null;
          type?: string;
          updated_at?: string | null;
        };
        Update: {
          chat_id?: number | null;
          content?: string;
          created_at?: string | null;
          file_name?: string | null;
          id?: number;
          is_read?: boolean | null;
          receiver_id?: string | null;
          sender_id?: string | null;
          type?: string;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'messages_chat_id_fkey';
            columns: ['chat_id'];
            isOneToOne: false;
            referencedRelation: 'chat';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'messages_receiver_id_fkey';
            columns: ['receiver_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'messages_sender_id_fkey';
            columns: ['sender_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      notification_pannel: {
        Row: {
          content: string | null;
          created_at: string;
          id: number;
          link: string | null;
          read: boolean | null;
          user_id: string | null;
        };
        Insert: {
          content?: string | null;
          created_at?: string;
          id?: number;
          link?: string | null;
          read?: boolean | null;
          user_id?: string | null;
        };
        Update: {
          content?: string | null;
          created_at?: string;
          id?: number;
          link?: string | null;
          read?: boolean | null;
          user_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'notification_pannel_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      notifications: {
        Row: {
          content: string | null;
          created_at: string | null;
          id: number;
          is_read: boolean | null;
          receiver_id: string;
          related_id: number | null;
          sender_id: string;
          type: string;
          updated_at: string | null;
        };
        Insert: {
          content?: string | null;
          created_at?: string | null;
          id?: number;
          is_read?: boolean | null;
          receiver_id: string;
          related_id?: number | null;
          sender_id: string;
          type: string;
          updated_at?: string | null;
        };
        Update: {
          content?: string | null;
          created_at?: string | null;
          id?: number;
          is_read?: boolean | null;
          receiver_id?: string;
          related_id?: number | null;
          sender_id?: string;
          type?: string;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'notifications_receiver_id_fkey';
            columns: ['receiver_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      poll: {
        Row: {
          created_at: string;
          id: number;
          options: Json[] | null;
          post_id: number | null;
          question: string | null;
        };
        Insert: {
          created_at?: string;
          id?: number;
          options?: Json[] | null;
          post_id?: number | null;
          question?: string | null;
        };
        Update: {
          created_at?: string;
          id?: number;
          options?: Json[] | null;
          post_id?: number | null;
          question?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'poll_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'post';
            referencedColumns: ['id'];
          },
        ];
      };
      poll_votes: {
        Row: {
          created_at: string;
          id: number;
          option_id: number | null;
          poll_id: number | null;
          user_id: string | null;
        };
        Insert: {
          created_at?: string;
          id?: number;
          option_id?: number | null;
          poll_id?: number | null;
          user_id?: string | null;
        };
        Update: {
          created_at?: string;
          id?: number;
          option_id?: number | null;
          poll_id?: number | null;
          user_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'poll_votes_poll_id_fkey';
            columns: ['poll_id'];
            isOneToOne: false;
            referencedRelation: 'poll';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poll_votes_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      post: {
        Row: {
          created_at: string;
          description: string | null;
          id: number;
          is_highlight: boolean;
          is_watermarked: boolean;
          media: Json | null;
          profil_id: string | null;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          id?: number;
          is_highlight?: boolean;
          is_watermarked?: boolean;
          media?: Json | null;
          profil_id?: string | null;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          id?: number;
          is_highlight?: boolean;
          is_watermarked?: boolean;
          media?: Json | null;
          profil_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'posts_profil_id_fkey';
            columns: ['profil_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      post_comment: {
        Row: {
          comment: string | null;
          created_at: string;
          id: number;
          posts_id: number | null;
          profile_id: string | null;
        };
        Insert: {
          comment?: string | null;
          created_at?: string;
          id?: number;
          posts_id?: number | null;
          profile_id?: string | null;
        };
        Update: {
          comment?: string | null;
          created_at?: string;
          id?: number;
          posts_id?: number | null;
          profile_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'comments_posts_id_fkey';
            columns: ['posts_id'];
            isOneToOne: false;
            referencedRelation: 'post';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'post_comment_profile_id_fkey';
            columns: ['profile_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      post_like: {
        Row: {
          created_at: string;
          id: number;
          posts_id: number | null;
          user_id: string | null;
        };
        Insert: {
          created_at?: string;
          id?: number;
          posts_id?: number | null;
          user_id?: string | null;
        };
        Update: {
          created_at?: string;
          id?: number;
          posts_id?: number | null;
          user_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'likes_posts_id_fkey';
            columns: ['posts_id'];
            isOneToOne: false;
            referencedRelation: 'post';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'post_like_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      profile: {
        Row: {
          allow_com: boolean;
          allow_likes: boolean;
          allow_see_last_sign_in: boolean;
          allow_stories_msg: boolean | null;
          avatar_url: string | null;
          banner_url: string | null;
          category: string | null;
          country: string | null;
          description_profil: string | null;
          email: string;
          firstname: string;
          id: string;
          is_admin: boolean;
          is_banned: boolean;
          is_first_connexion: boolean;
          is_private: boolean;
          lastname: string;
          location: string | null;
          pricing: string | null;
          role: string;
          tel: string | null;
          updated_at: string | null;
          username: string;
          website: string | null;
        };
        Insert: {
          allow_com?: boolean;
          allow_likes?: boolean;
          allow_see_last_sign_in?: boolean;
          allow_stories_msg?: boolean | null;
          avatar_url?: string | null;
          banner_url?: string | null;
          category?: string | null;
          country?: string | null;
          description_profil?: string | null;
          email: string;
          firstname: string;
          id: string;
          is_admin?: boolean;
          is_banned?: boolean;
          is_first_connexion?: boolean;
          is_private?: boolean;
          lastname: string;
          location?: string | null;
          pricing?: string | null;
          role?: string;
          tel?: string | null;
          updated_at?: string | null;
          username: string;
          website?: string | null;
        };
        Update: {
          allow_com?: boolean;
          allow_likes?: boolean;
          allow_see_last_sign_in?: boolean;
          allow_stories_msg?: boolean | null;
          avatar_url?: string | null;
          banner_url?: string | null;
          category?: string | null;
          country?: string | null;
          description_profil?: string | null;
          email?: string;
          firstname?: string;
          id?: string;
          is_admin?: boolean;
          is_banned?: boolean;
          is_first_connexion?: boolean;
          is_private?: boolean;
          lastname?: string;
          location?: string | null;
          pricing?: string | null;
          role?: string;
          tel?: string | null;
          updated_at?: string | null;
          username?: string;
          website?: string | null;
        };
        Relationships: [];
      };
      report: {
        Row: {
          created_at: string;
          id: number;
          media: Json | null;
          message: string | null;
          reason: string | null;
          reason_details: string | null;
          status: Database['public']['Enums']['demand_status'];
          user_reported_by_id: string | null;
          user_reported_id: string | null;
        };
        Insert: {
          created_at?: string;
          id?: number;
          media?: Json | null;
          message?: string | null;
          reason?: string | null;
          reason_details?: string | null;
          status?: Database['public']['Enums']['demand_status'];
          user_reported_by_id?: string | null;
          user_reported_id?: string | null;
        };
        Update: {
          created_at?: string;
          id?: number;
          media?: Json | null;
          message?: string | null;
          reason?: string | null;
          reason_details?: string | null;
          status?: Database['public']['Enums']['demand_status'];
          user_reported_by_id?: string | null;
          user_reported_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'report_user_reported_by_id_fkey';
            columns: ['user_reported_by_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'report_user_reported_id_fkey';
            columns: ['user_reported_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      secure_album: {
        Row: {
          created_at: string;
          id: string;
          name: string;
          owner_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          name: string;
          owner_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          name?: string;
          owner_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'secure_image_list_owner_id_fkey';
            columns: ['owner_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      secure_album_medias: {
        Row: {
          album_id: string;
          created_at: string;
          id: number;
          media: Json | null;
          owner_id: string;
          post_linked_id: number | null;
          status: Database['public']['Enums']['status_secure_album_media'];
          updated_at: string | null;
        };
        Insert: {
          album_id: string;
          created_at?: string;
          id?: number;
          media?: Json | null;
          owner_id: string;
          post_linked_id?: number | null;
          status?: Database['public']['Enums']['status_secure_album_media'];
          updated_at?: string | null;
        };
        Update: {
          album_id?: string;
          created_at?: string;
          id?: number;
          media?: Json | null;
          owner_id?: string;
          post_linked_id?: number | null;
          status?: Database['public']['Enums']['status_secure_album_media'];
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'secure_album_medias_album_id_fkey';
            columns: ['album_id'];
            isOneToOne: false;
            referencedRelation: 'secure_album';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'secure_album_medias_owner_id_fkey';
            columns: ['owner_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'secure_album_medias_post_linked_id_fkey';
            columns: ['post_linked_id'];
            isOneToOne: false;
            referencedRelation: 'post';
            referencedColumns: ['id'];
          },
        ];
      };
      story: {
        Row: {
          background: string | null;
          created_at: string;
          description: string | null;
          file_name: string;
          id: number;
          read_by: string[] | null;
          user_id: string;
        };
        Insert: {
          background?: string | null;
          created_at?: string;
          description?: string | null;
          file_name: string;
          id?: number;
          read_by?: string[] | null;
          user_id: string;
        };
        Update: {
          background?: string | null;
          created_at?: string;
          description?: string | null;
          file_name?: string;
          id?: number;
          read_by?: string[] | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'story_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      subscription: {
        Row: {
          created_at: string;
          creator_id: string;
          id: number;
          status: string | null;
          subscriber_id: string;
        };
        Insert: {
          created_at?: string;
          creator_id: string;
          id?: number;
          status?: string | null;
          subscriber_id: string;
        };
        Update: {
          created_at?: string;
          creator_id?: string;
          id?: number;
          status?: string | null;
          subscriber_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'subscriptions_creator_id_fkey';
            columns: ['creator_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'subscriptions_subscriber_id_fkey';
            columns: ['subscriber_id'];
            isOneToOne: false;
            referencedRelation: 'profile';
            referencedColumns: ['id'];
          },
        ];
      };
      vocal: {
        Row: {
          created_at: string;
          id: number;
          post_id: number;
          url: string;
        };
        Insert: {
          created_at?: string;
          id?: number;
          post_id: number;
          url: string;
        };
        Update: {
          created_at?: string;
          id?: number;
          post_id?: number;
          url?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'vocal_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'post';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      get_last_sign_in: {
        Args: {
          user_id: string;
        };
        Returns: string;
      };
    };
    Enums: {
      demand_status: 'accepted' | 'refused' | 'pending';
      status_secure_album_media: 'published' | 'not_published';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type PublicSchema = Database[Extract<keyof Database, 'public'>];

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema['Tables'] & PublicSchema['Views'])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions['schema']]['Tables'] &
        Database[PublicTableNameOrOptions['schema']]['Views'])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions['schema']]['Tables'] &
      Database[PublicTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema['Tables'] &
        PublicSchema['Views'])
    ? (PublicSchema['Tables'] &
        PublicSchema['Views'])[PublicTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema['Tables']
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions['schema']]['Tables']
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema['Tables']
    ? PublicSchema['Tables'][PublicTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema['Tables']
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions['schema']]['Tables']
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema['Tables']
    ? PublicSchema['Tables'][PublicTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema['Enums']
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions['schema']]['Enums']
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions['schema']]['Enums'][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema['Enums']
    ? PublicSchema['Enums'][PublicEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof PublicSchema['CompositeTypes']
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database;
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof PublicSchema['CompositeTypes']
    ? PublicSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;
