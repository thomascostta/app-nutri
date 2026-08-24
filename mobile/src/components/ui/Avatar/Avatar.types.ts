export type AvatarSize = 'sm' | 'md' | 'lg';

export type AvatarProps = {
  name: string;
  uri?: string | null;
  size?: AvatarSize;
};
