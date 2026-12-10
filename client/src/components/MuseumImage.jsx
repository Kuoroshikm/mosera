import { useState } from 'react';
import { Frame } from 'lucide-react';

export default function MuseumImage({
  src,
  alt,
  className = '',
  caption = '',
  onClick,
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="flex flex-col h-full">
      <div
        onClick={onClick}
        className={`relative overflow-hidden bg-[#2C1A10] border border-[#5C3D2E] rounded-[4px] ${
          onClick ? 'cursor-pointer group' : ''
        } ${className}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover transition-transform duration-300 ease-out ${
              onClick ? 'group-hover:scale-[1.02]' : ''
            }`}
          />
        ) : (
          <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#2C1A10] via-[#3D2517] to-[#1A0F0A]">
            <Frame className="w-8 h-8 text-[#CA8A04] mb-3 opacity-80" aria-hidden="true" />
            <p className="font-display text-sm text-[#F5E6D3] tracking-wide">{alt}</p>
            <p className="text-xs text-[#BFA98A] mt-1">Archival Plate Unavailable</p>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="mt-2 text-xs italic text-[#BFA98A] leading-relaxed">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
