'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Speaker } from '@/types/conference';

interface PersonCardProps {
  speaker: Speaker;
  aspectClassName?: string;
  className?: string;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('');
}

export function PersonCard({
  speaker,
  aspectClassName = 'aspect-[3/4]',
  className = '',
}: PersonCardProps) {
  const { name, role, photo, accentColor } = speaker;
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      className={`relative flex items-end overflow-hidden rounded-[26px] text-white ${aspectClassName} ${className}`}
      style={{ backgroundColor: accentColor }}
      initial={{ opacity: 0, y: 60, rotate: 5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      whileHover={{ y: -8, rotate: -1.5 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 80, damping: 14 }}
    >
      <span
        className="pointer-events-none absolute inset-0 grid place-items-center text-[5rem] font-extrabold opacity-25"
        aria-hidden="true"
      >
        {getInitials(name)}
      </span>

      {photo && !imageError && (
        <img
          src={photo}
          alt={name}
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div className="relative w-full bg-gradient-to-t from-brand-ink/80 to-transparent px-[18px] pb-[18px] pt-[60px]">
        <strong className="block leading-[1.2]">{name}</strong>
        <em className="text-[0.85rem] not-italic opacity-85">{role}</em>
      </div>
    </motion.div>
  );
}
