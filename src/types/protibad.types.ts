export type Screen =
  | "home"
  | "setup"
  | "feed"
  | "post"
  | "profile"
  | "comments"
  | "notifications";

export interface UserProfile {
  username: string;
  dateOfBirth: string;
  avatarInitial: string;
  avatarColor: string;
}

export interface StoryPost {
  id: string;
  username: string;
  avatarInitial: string;
  avatarColor: string;
  timeAgo: string;
  location?: string;
  title: string;
  description: string;
  supportCount: number;
  unsupportCount: number;
  commentCount: number;
}

export interface CommentReply {
  id: string;
  username: string;
  avatarInitial: string;
  avatarColor: string;
  timeAgo: string;
  text: string;
}

export interface PostComment extends CommentReply {
  replies: CommentReply[];
}

export interface AppNotification {
  id: string;
  username: string;
  avatarInitial: string;
  avatarColor: string;
  text: string;
  timeAgo: string;
  unread: boolean;
  group: "today" | "yesterday";
}
