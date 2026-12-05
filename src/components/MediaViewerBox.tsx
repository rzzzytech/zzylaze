import React, { useState } from 'react';
import { ProjectMediaItem } from '../types/portfolio';
import { isSafeImageSrc } from '../utils/portfolioHelpers';
import { BlueprintSchematic } from './BlueprintSchematic';

interface MediaViewerBoxProps {
  mediaItem?: ProjectMediaItem;
  isModal?: boolean;
}

export const MediaViewerBox: React.FC<MediaViewerBoxProps> = ({
  mediaItem,
  isModal = false,
}) => {
  const [hasError, setHasError] = useState(false);

  const hasValidSrc = Boolean(mediaItem && isSafeImageSrc(mediaItem.src) && !hasError);

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden border border-borderTech bg-obsidian ${
        isModal ? 'rounded-xl' : 'rounded-lg'
      }`}
    >
      {hasValidSrc && mediaItem ? (
        <img
          src={mediaItem.src}
          alt={mediaItem.caption || 'Dokumentasi proyek Muhammad Rizky Maulana'}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-300 ${
            isModal ? '' : 'group-hover:scale-[1.03]'
          }`}
        />
      ) : (
        <BlueprintSchematic blueprint={mediaItem?.blueprint} caption={mediaItem?.caption} />
      )}
    </div>
  );
};
