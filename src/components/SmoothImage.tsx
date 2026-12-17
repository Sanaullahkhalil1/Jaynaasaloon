import React, { useState } from 'react';

interface SmoothImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
  placeholderClassName?: string;
}

export const SmoothImage: React.FC<SmoothImageProps> = ({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  placeholderClassName = '',
  loading = 'lazy',
  onLoad,
  onError,
  ...rest
}) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#efe7d8] dark:bg-[#17161c] ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-br from-[#f4ede0] via-[#e8dcc8] to-[#f4ede0] dark:from-[#1d1a16] dark:via-[#15151d] dark:to-[#111116] animate-pulse ${placeholderClassName}`}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          setLoaded(true);
          onError?.(e);
        }}
        className={`${className} transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...rest}
      />
    </div>
  );
};
