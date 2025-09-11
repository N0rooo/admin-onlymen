import type { Database } from './supabase';

export type TPost = Pick<
  Database['public']['Tables']['post']['Row'],
  | 'id'
  | 'description'
  | 'created_at'
  | 'media'
  | 'is_highlight'
  | 'is_watermarked'
>;

export type TPostWithDetails = TPost & {
  post_like: Database['public']['Tables']['post_like']['Row'][];
  post_comment: TPostComment[];
  profile: Pick<
    TProfile,
    | 'id'
    | 'username'
    | 'avatar_url'
    | 'allow_com'
    | 'allow_likes'
    | 'allow_see_last_sign_in'
    | 'is_private'
  >;
  poll?: TPoll[] | null;
  vocal?: Database['public']['Tables']['vocal']['Row'][];
  announcement?: AnnouncementType | null;
};

export type TPostOnlyPostId = Pick<TPost, 'id'>;

export type TSubscription = Database['public']['Tables']['subscription']['Row'];

export type TPostSubscription =
  Database['public']['Tables']['subscription']['Row'];

export type TProfile = Database['public']['Tables']['profile']['Row'];

export type TCreatorDemand =
  Database['public']['Tables']['creator_demand']['Row'];

export type TReport = Database['public']['Tables']['report']['Row'] & {
  reported_by: TProfile | null;
  reported_user: TProfile | null;
};

export type TBanedUser = Database['public']['Tables']['profile']['Row'] & {
  report: Database['public']['Tables']['report']['Row'][];
};

export type TCreatorDemandInsert = Pick<
  Database['public']['Tables']['creator_demand']['Row'],
  | 'email'
  | 'username'
  | 'avatar_url'
  | 'banner_url'
  | 'description'
  | 'user_id'
  | 'country'
  | 'firstname'
  | 'tel'
  | 'has_agency'
  | 'lastname'
  | 'autorisation_url'
  | 'identity_url'
  | 'identity_agency_url'
  | 'status'
>;

export type TPostComment =
  Database['public']['Tables']['post_comment']['Row'] & {
    profile: Pick<TProfile, 'id' | 'username' | 'avatar_url'> | null;
  };

export type TFavAccount =
  Database['public']['Tables']['favorite_account']['Row'];

export type TCreatorNeed = Database['public']['Tables']['creator_needs']['Row'];

export type TFavAccountCreatorId = Pick<TFavAccount, 'creator_id'>;

export type TCreatorNeedUserNeed = Pick<TCreatorNeed, 'user_need'>;

export type TPostLike = Database['public']['Tables']['post_like']['Row'];

export type TPostLikeComment = TPostOnlyPostId & {
  post_like: TPostLike[];
  post_comment: TPostComment[];
};

export type TPostLikeCommentId = {
  id: number;
  post_like: TPostLike[];
  created_at: string;
  post_comment: TPostComment[];
  description: string | null;
};

export type TPostLikeCommentProfileWithBlob =
  | (TPostLikeCommentId & {
      profile: TProfileForPost | null;
    })
  | null;

export type TSubStory = {
  profile: {
    id: string;
    avatar_url: string;
    username: string;
    allow_stories_msg: boolean;
  };
  stories: TStory[];
};

export type TStory = {
  post_url: null | string;
  id: number;
  file_name: string;
  description: string;
  created_at: string;
  background?: string | null;
};

export type TPollSimple = {
  question: string;
  options: {
    id: string;
    text: string;
  }[];
};

export type TPollOption = {
  id: number;
  text: string;
};
export type TPoll = Database['public']['Tables']['poll']['Row'] & {
  votes: Database['public']['Tables']['poll_votes']['Row'][];
};

export type TProfileForPost = Pick<TProfile, 'id' | 'avatar_url' | 'username'>;

export type TSubscriptionProfilePost = TSubscription & {
  profile:
    | (TProfileForPost & {
        post: Database['public']['Tables']['post']['Row'][] | null;
      })[]
    | null;
};

export type TMessage = Database['public']['Tables']['messages']['Row'];

export type TMessageInsert = Database['public']['Tables']['messages']['Insert'];

export type TNotification =
  Database['public']['Tables']['notifications']['Row'];

export type TNotificationPannel =
  Database['public']['Tables']['notification_pannel']['Row'];

export type TSecureAlbumMedias =
  Database['public']['Tables']['secure_album_medias']['Row'] & {
    album: Database['public']['Tables']['secure_album']['Row'];
  };

export type TSecureAlbum = Database['public']['Tables']['secure_album']['Row'];

export type UploadedMedia = {
  id: string;
  src: string;
  type: 'image' | 'video' | 'file';
  scale: number;
  file: File;
  background: string;
};

export type UploadedReportMedia = {
  id: string;
  src: string;
  type: 'image' | 'video' | 'file';
  file: File;
};

export type MediaItem = {
  mediaUrl: string;
  signedUrl: string;
  type: 'image' | 'video' | 'file';
  scale: number;
  background: string;
};

export type AnnouncementType = {
  type: 'info' | 'warning' | 'tip' | 'promo';
  title: string;
  content: string;
  action?: {
    label: string;
    onClick: () => void;
  };
};
