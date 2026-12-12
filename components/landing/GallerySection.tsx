'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GALLERY_MOMENTS } from '@/data/conference';
import type { GalleryMoment } from '@/types/conference';

interface GalleryTileProps {
  moment: GalleryMoment;
  index: number;
}

function GalleryTile({ moment, index }: GalleryTileProps) {
  const [imageError, setImageError] = useState(false);
  const isTall = index === 0 || index === 4;

  return (
    <motion.figure
      style={{ backgroundColor: moment.accentColor }}
      whileHover={{ scale: 1.03, rotate: index % 2 ? 1.2 : -1.2 }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: (index % 3) * 0.08 }}
      className={`relative overflow-hidden rounded-[24px] text-white ${
        isTall ? 'row-span-2' : ''
      }`}
    >
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute right-0 top-0 w-[70%] fill-none stroke-white/35 stroke-[7]"
      >
        <circle cx="100" cy="0" r="60" />
        <circle cx="100" cy="0" r="38" />
      </svg>

      {!imageError && (
        <img
          src={moment.imageSrc}
          alt={moment.title}
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <figcaption className="absolute bottom-3 left-4 rounded-full bg-brand-ink/55 px-3 py-0.5 text-[1.1rem] font-bold">
        {moment.title}
      </figcaption>
    </motion.figure>
  );
}

export function GallerySection() {
  return (
    <SectionContainer id="gallery" surface="white">
      <SectionHeading text="Moments from 2026" />
      <div className="grid auto-rows-[150px] grid-cols-2 gap-[14px] md:auto-rows-[190px] md:grid-cols-3">
        {GALLERY_MOMENTS.map((moment, index) => (
          <GalleryTile key={moment.title} moment={moment} index={index} />
        ))}
      </div>
    </SectionContainer>
  );
}
