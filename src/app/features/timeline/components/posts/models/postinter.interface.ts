export type PostLike = string | { _id?: string };

export interface Postinter {
  _id: string;
  body: string;
  image: string;
  privacy: string;
  user: User;
  sharedPost: null;
  likes: PostLike[];
  createdAt: string;
  commentsCount: number;
  topComment: null;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
  bookmarked: boolean;
  liked?: boolean;
}

interface User {
  _id: string;
  name: string;
  username: string;
  photo: string;
}
