import type { ReactNode } from 'react';

export type PopupConfig = {
  title?: string;
  children: ReactNode;
};

export interface UserData {
  _id: string;
  name: string;
  about: string;
  avatar: string;
}

export interface CardData {
  _id: string;
  name: string;
  link: string;
  owner: string;
  createdAt: string;
  isLiked: boolean;
}

export interface UserInfoData {
  name: string;
  about: string;
}

export interface AvatarData {
  avatar: string;
}

export interface CardFormData {
  name: string;
  link: string;
}

export interface CurrentUserContextType {
  currentUser: UserData | null;
  handleUpdateUser: (data: UserInfoData) => Promise<void>;
  handleUpdateAvatar: (data: AvatarData) => Promise<void>;
  handleAddPlaceSubmit: (data: CardFormData) => Promise<void>;
}
