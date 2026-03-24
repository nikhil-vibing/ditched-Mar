import type { VcJoinPaylod } from "./socket";

// --- Tiers subscription mutation ---
export interface SubscribeTierResponse {
      message: string;
      member_tier_id: string;
}
export type QueryMemberMeResponse = {
      tiers: TierItem[];
      feeds: FeedItem[];
      member: MemberDetails;
      s3_bucket: string;
};

export type QueryMemberResponse = {
      tiers: {
            id: string;
            name: string;
      }[];
      member: {
            id: string;
            name: string | null;
            bio: string | null;
            profile_key: string | null;
            banner_key: string | null;
            accent_color: string | null;
            createdAt: string;
      };
};

export interface FeedItem {
      feed_id: string;
      permission_flags: number;
      feed: FeedDetails;
}

export interface FeedVideoDetails {
      yt_video_link: string | null;
      content_s3_key: string | null;
}

export interface FeedDetails {
      feed_type: EnumFeedType;
      title: string;
      description: string;
      thumbnail_key: string | null;
      feed_video: FeedVideoDetails | null;
      voice_feed_config: {
            max_participants: number;
      } | null;
      custom_app_data: {
            frontend_host: string;
            icon_key: string | null;
      } | null;
}

export interface TierItem {
      id: string;
      name: string;
      inr_price: number;
      createdAt?: string;
      updatedAt?: string;
      membership: boolean;
}

export interface QueryTiersWithMembershipResponse {
      tiers: Array<{
            id: string;
            name: string;
            inr_price: number;
            createdAt: string;
            updatedAt: string;
            membership: boolean;
            feeds: Array<{
                  id: string;
                  feed_type: string;
                  title: string;
                  description: string | null;
                  permission_flags: number;
                  createdAt: string;
                  updatedAt: string;
            }>;
      }>;
}

export enum EnumFeedType {
      LONG = "long",
      SHORT = "short",
      CHAT = "chat",
      VOICE = "voice",
      CUSTOM_APP = "custom_app",
}

export interface MemberDetails {
      platform_id: string;
      email: string | null;
      id: string;
      name: string | null;
      phone: string | null;
      profile_key: string | null;
      bio: string | null;
      banner_key: string | null;
      accent_color: string | null;
      createdAt: string;
      updatedAt: string;
}
// Long-form sections/details
export interface LongFormContentItem {
      id: string;
      long_form_sections_id: string;
      title: string;
      description: string;
      content_type: "video" | "doc";
      meta?: {
            content_s3_key?: string;
            thumbnail_s3_key?: string;
            video_duration_sec?: number;
            youtube_url?: string;
            yt_thumbnail_url?: string;
      };
      createdAt: string;
      updatedAt: string;

      lesson_progress: LessonProgress | null;
}

export interface LongFormSectionItem {
      id: string;
      feed_id: string;
      title: string;
      description: string;
      sort_order: number;
      createdAt: string;
      updatedAt: string;
      contents: LongFormContentItem[];

      total: number;
      completedCount: number;
}

export interface QueryLongFormDetailsResponse {
      sections: LongFormSectionItem[];
}

// Members list
export interface MemberItem {
      id: string;
      platform_id: string;
      name: string | null;
      email: string | null;
      phone: string | null;
      createdAt: string;
      updatedAt: string;
}

export type MembersPageMeta = {
      // Keep flexible since backend meta shape can vary
      page?: number;
      pageCount?: number;
      total?: number;
      perPage?: number;
      [key: string]: unknown;
};

export interface MembersListResponse {
      members: {
            profile_key: string;
            email: string | null;
            name: string | null;
            id: string;
      }[];
      meta: {
            hasNextPage: boolean;
            isFirstPage: boolean;
            isLastPage: boolean;
            currentPage: number;
            previousPage: number | null;
            nextPage: number | null;
            pageCount: number;
            totalCount: number;
      };
}

// Platform settings
export type PlatformSettings = {
      platform_id: string;
      domain_name: string;
      meta_title: string;
      meta_description: string;
      color_light: Record<string, string>;
      color_dark: Record<string, string>;
      icon_key: string;
      fav_key: string;
      created_at: string;
      updated_at: string;
};

export type BrandDetails = {
      meta_title: string;
      meta_description: string;
      platform_id: string;
      icon_key: string;
      fav_key: string;
      enabled: boolean;
};
export interface ShortsPageMeta {
      isFirstPage: boolean;
      isLastPage: boolean;
      currentPage: number;
      previousPage: any;
      nextPage: number;
      pageCount: number;
      totalCount: number;
}

export interface ShortItem {
      id: string;
      by_member_id: string;
      video_url: string;
      title: string;
      description: string;
      feed_id: string;
      createdAt: string;
      updatedAt: string;
}

export interface ShortsListResponse {
      shorts: {
            data: ShortItem[];
            meta: ShortsPageMeta;
      };
}

export interface QueryShortResponse {
      details: ShortItem;
      url: string;
}
export interface MessageItem {
      feed_id: string;
      id: string;
      sender_id: string;
      reply_to: string | null;
      message: string;
      parent: {
            message: string | null;
            member: {
                  id?: string;
                  name: string | null;
                  accent_color: string | null;
            };
      } | null;
      attachments: {
            type: "image" | "video" | "other";
            id: string;
            file_url: string;
      }[];
      member: {
            name: string;
            profile_key: string | null;
            accent_color: string | null;
      };
      temp?: boolean;
}

export interface LessonProgress {
      id: string;
      section_contents_id: string;
      member_id: string;
      completedAt?: string | null;
      last_position_sec?: number | null;
}

export type QueryVoiceFeedActiveMembersListItem = {
      feed_id: string;
      members: VcJoinPaylod["member"][];
};

export type VoiceFeedConfig = {
      max_participants: number;
      video_quality: number;
      fps: number;
      video_bitrate_kbps: number;
      voice_bitrate_kbps: number;
};
