import React from 'react';
import adnexOfficialSticker from '../assets/images/adnex_official_sticker.png';

interface AdnexGoldEmblemProps {
  className?: string;
  title?: string;
}

/**
 * Official ADNEX JEWELLERY SIGNAGE Die-Cut 3D Sticker Crest.
 * Regenerated directly from the user's bespoke ADNEX golden eagle & solitaire diamond crest
 * with ZERO outer circle, ZERO outer ring, and ZERO surrounding column/box
 * (true alpha-transparent PNG floating cleanly with subtle 3D drop shadow).
 */
export const AdnexGoldEmblem: React.FC<AdnexGoldEmblemProps> = ({
  className = 'w-9 h-9',
  title = 'ADNEX JEWELLERY SIGNAGE — Official 3D Gold Sticker Crest',
}) => {
  return (
    <img
      src={adnexOfficialSticker}
      alt={title}
      draggable={false}
      referrerPolicy="no-referrer"
      style={{
        background: 'transparent',
        border: 'none',
        borderRadius: 0,
        outline: 'none',
      }}
      className={`select-none object-contain bg-transparent border-0 rounded-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.78)] ${className}`}
    />
  );
};
