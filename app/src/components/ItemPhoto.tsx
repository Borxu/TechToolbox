import type { ReactNode } from 'react';
import { Icon } from './Icon';

export interface Photo {
  src: string;
  /**
   * One size setting for each item, set when its photo is uploaded.
   * Photos have different amounts of white space, so 1 doesn't look the same for all of them.
   */
  scale: number;
}

/** The photo at any size. It is described by the name next to it, so it has no text of its own. */
export function ItemImage({ photo, className = '' }: { photo?: Photo; className?: string }) {
  return (
    <span className={`flex items-center justify-center overflow-hidden ${className}`}>
      {photo ? (
        <img src={photo.src} alt="" className="size-full object-contain" style={{ scale: photo.scale }} />
      ) : (
        <Icon name="photo" className="text-border-default" />
      )}
    </span>
  );
}

interface ItemPhotoProps {
  photo?: Photo;
  /** Large on Item details, and medium on Ready and Active loan details. */
  size?: 'large' | 'medium';
  /** The status, and the queue under it when someone is waiting. */
  badges?: ReactNode;
}

/** The large photo on a details page: large on Item details, medium on the loans. */
export function ItemPhoto({ photo, size = 'large', badges }: ItemPhotoProps) {
  return (
    <div
      className={`relative shrink-0 rounded-150 border border-border-default bg-background px-50 ${size === 'large' ? 'h-[216px] py-200' : 'h-[140px] py-50'}`}
    >
      <ItemImage photo={photo} className="size-full" />
      <div className="absolute top-150 left-150 flex flex-col items-start gap-50">{badges}</div>
    </div>
  );
}
