import { PersonCard } from '@/components/ui/PersonCard';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LAST_YEAR_SPEAKERS } from '@/data/conference';

export function LastYearSection() {
  return (
    <SectionContainer id="last-year" surface="white">
      <SectionHeading text="Last year: Fearless, turning bold ideas into breakthroughs" />
      <p className="mb-[30px] max-w-[560px]">
        24 January 2026, Lagos. Hundreds of founders, creatives and professionals in the room, with
        virtual attendance open worldwide.
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-[18px]">
        {LAST_YEAR_SPEAKERS.map((speaker) => (
          <PersonCard key={speaker.name} speaker={speaker} />
        ))}
      </div>
    </SectionContainer>
  );
}
