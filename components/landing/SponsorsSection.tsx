import { ActionButton } from '@/components/ui/ActionButton';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PAST_PARTNERS, SPONSOR_EMAIL, SPONSOR_TIERS } from '@/data/conference';

export function SponsorsSection() {
  const sponsorMailto = `mailto:${SPONSOR_EMAIL}?subject=Sponsoring%20Audacity%20Conference%202027`;

  return (
    <SectionContainer id="sponsors" surface="cream">
      <SectionHeading text="Partners who backed the 2026 edition" />

      <div className="mt-[22px] flex flex-wrap gap-3">
        {PAST_PARTNERS.map((partner) => (
          <span
            key={partner}
            className="rounded-full border-2 border-brand-purple px-[18px] py-2 font-semibold"
          >
            {partner}
          </span>
        ))}
      </div>

      <div className="my-[34px] grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[18px]">
        {SPONSOR_TIERS.map((tier) => (
          <div
            key={tier.title}
            style={{ borderLeftColor: tier.accentColor }}
            className="border-l-[6px] py-1.5 pl-[18px]"
          >
            <h3 className="mb-1.5 text-[1.3rem]">{tier.title}</h3>
            <p>{tier.description}</p>
          </div>
        ))}
      </div>

      <ActionButton href={sponsorMailto} variant="amber">
        Become a partner
      </ActionButton>
    </SectionContainer>
  );
}
