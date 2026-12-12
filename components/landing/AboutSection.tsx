import { PersonCard } from '@/components/ui/PersonCard';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ABOUT_SPEAKERS } from '@/data/conference';

export function AboutSection() {
  return (
    <SectionContainer
      id="about"
      surface="cream"
      innerClassName="grid grid-cols-1 items-center gap-[30px] md:grid-cols-[1.1fr_0.9fr] md:gap-[60px]"
    >
      <div>
        <SectionHeading text="What does it take to build a life that keeps producing results?" />
        <p>
          Desire alone isn’t enough. This year’s Lagos edition brings together people, ideas and
          practical insight on the systems behind lasting success.
        </p>
        <p className="mt-3.5">
          Whether you’re a student, an entrepreneur or a career professional, you’ll leave with a
          clearer way to build.
        </p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-[18px]">
        {ABOUT_SPEAKERS.map((speaker) => (
          <PersonCard key={speaker.name} speaker={speaker} />
        ))}
      </div>
    </SectionContainer>
  );
}
