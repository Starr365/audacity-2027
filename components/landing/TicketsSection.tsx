'use client';

import { ActionButton } from '@/components/ui/ActionButton';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TiltCard } from '@/components/ui/TiltCard';
import { TICKET_TIERS } from '@/data/conference';
import { getTicketUrl, handleTicketClick } from '@/lib/links';

export function TicketsSection() {
  return (
    <SectionContainer id="tickets" surface="cream">
      <SectionHeading text="Pick your seat" />

      <div className="mt-[34px] grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6 [perspective:1200px]">
        {TICKET_TIERS.map((tier) => {
          const isFeatured = Boolean(tier.featured);

          return (
            <TiltCard
              key={tier.id}
              className={`rounded-[30px] border-[3px] border-brand-purple p-[38px] ${
                isFeatured ? 'rotate-[1deg] bg-brand-purple text-white' : ''
              }`}
            >
              <h3 className="text-[1.2rem]">{tier.name}</h3>

              <div
                className={`mb-3.5 mt-1.5 text-[3rem] font-extrabold ${
                  isFeatured ? 'text-brand-amber' : ''
                }`}
              >
                {tier.price}
              </div>

              <ul className="mb-[26px] list-none">
                {tier.perks.map((perk) => (
                  <li key={perk} className="ticket-perk">
                    {perk}
                  </li>
                ))}
              </ul>

              <ActionButton
                href={getTicketUrl(tier.id)}
                onClick={handleTicketClick(tier.id)}
                variant={isFeatured ? 'amber' : 'primary'}
              >
                {tier.ctaLabel}
              </ActionButton>
            </TiltCard>
          );
        })}
      </div>
    </SectionContainer>
  );
}
