import type { CSSProperties } from 'react';
import { PictureHeader as PictureHeaderType } from '../../types';
import { pictureHeightMap, borderRadiusMap } from '../../utils/numberSystems';

interface PictureHeaderProps {
  pictureHeader: PictureHeaderType;
}

export function PictureHeader({ pictureHeader }: PictureHeaderProps) {
  if (!pictureHeader.enabled || !pictureHeader.imageData) {
    return null;
  }

  const height = pictureHeightMap[pictureHeader.height];
  const borderRadius = borderRadiusMap[pictureHeader.borderRadius];

  const imageStyle: CSSProperties = {
    width: '100%',
    height,
    objectFit: pictureHeader.fit,
    objectPosition: pictureHeader.position,
    borderRadius: pictureHeader.borderRadius !== 'none' ? `${borderRadius} ${borderRadius} 0 0` : undefined,
  };

  const containerStyle: CSSProperties = {
    position: 'relative',
    overflow: 'hidden',
  };

  const captionBaseStyle: CSSProperties = {
    textAlign: 'center',
    padding: '0.5rem 1rem',
    fontSize: '0.875rem',
    fontWeight: 500,
  };

  const overlayCaptionStyle: CSSProperties = {
    ...captionBaseStyle,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    color: 'white',
  };

  const belowCaptionStyle: CSSProperties = {
    ...captionBaseStyle,
    backgroundColor: '#f8fafc',
    color: '#374151',
    borderBottom: '1px solid #e5e7eb',
  };

  const aboveCaptionStyle: CSSProperties = {
    ...captionBaseStyle,
    backgroundColor: '#f8fafc',
    color: '#374151',
    borderBottom: '1px solid #e5e7eb',
  };

  return (
    <div style={containerStyle}>
      {/* Caption above image */}
      {pictureHeader.showCaption && pictureHeader.caption && pictureHeader.captionPosition === 'above' && (
        <div style={aboveCaptionStyle}>
          {pictureHeader.caption}
        </div>
      )}

      {/* Image */}
      <div style={{ position: 'relative' }}>
        <img
          src={pictureHeader.imageData}
          alt={pictureHeader.caption || 'Calendar header'}
          style={imageStyle}
        />

        {/* Overlay caption */}
        {pictureHeader.showCaption && pictureHeader.caption && pictureHeader.captionPosition === 'overlay' && (
          <div style={overlayCaptionStyle}>
            {pictureHeader.caption}
          </div>
        )}
      </div>

      {/* Caption below image */}
      {pictureHeader.showCaption && pictureHeader.caption && pictureHeader.captionPosition === 'below' && (
        <div style={belowCaptionStyle}>
          {pictureHeader.caption}
        </div>
      )}
    </div>
  );
}
