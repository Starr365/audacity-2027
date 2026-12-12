'use client';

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
  const isTall = index === 0 || index === 4;

  return (
    <motion.figure
      style={{ backgroundColor: moment.accentColor }}
      whileHover={{ scale: 1.03, rotate: index % 2 ? 1.2 : -1.2 }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: (index % 3) * 0.08 }}
      className={`relative overflow-hidden rounded-[20px] text-white sm:rounded-[24px] ${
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

      {/* Uncomment once gallery photos are added in public/gallery/1.jpg ... 6.jpg:
      <img
        src={moment.imageSrc}
        alt={moment.title}
        className="absolute inset-0 h-full w-full object-cover"
      />
      */}

      <figcaption className="absolute bottom-2.5 left-3 rounded-full bg-brand-ink/55 px-2.5 py-0.5 text-sm font-bold sm:bottom-3 sm:left-4 sm:px-3 sm:text-[1.1rem]">
        {moment.title}
      </figcaption>
    </motion.figure>
  );
}

export function GallerySection() {
  return (
    <SectionContainer id="gallery" surface="white">
      <SectionHeading text="Moments from 2026" />
      <div className="grid auto-rows-[130px] grid-cols-2 gap-3 sm:auto-rows-[150px] sm:gap-[14px] md:auto-rows-[190px] md:grid-cols-3">
        {GALLERY_MOMENTS.map((moment, index) => (
          <GalleryTile key={moment.title} moment={moment} index={index} />
        ))}
      </div>
    </SectionContainer>
  );
}
