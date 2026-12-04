import React from 'react';
import PageHero from '../components/common/PageHero';
import DarshanBar from '../components/features/DarshanBar';
import SectionHeader from '../components/common/SectionHeader';
import GalleryGrid from '../components/cards/GalleryGrid';
import usePageMeta from '../hooks/usePageMeta';

export default function Gallery() {
  usePageMeta(
    'Photo Gallery | Kannamcodu Sree Subrahmanya Swami Temple',
    'Explore holy pictures and visual memories of Kannamcodu Sree Subrahmanya Swami Temple, including Vel Kavadi, Manjal Neerattu, and temple architecture.'
  );

  return (
    <>
      <PageHero
        title="Photo Gallery"
        subtitle="ക്ഷേത്ര ദൃശ്യങ്ങളും പുണ്യ നിമിഷങ്ങളും"
        bgImage="/images/temple/temple-aerial.webp"
      />

      <DarshanBar />

      <section className="gallery-section py-5">
        <div className="container">
          <SectionHeader
            label="Visual Memories"
            title="Temple Gallery"
            titleMal="ഫോട്ടോ ഗ്യാലറി"
            subtitle="വേൽ കാവടി, മഞ്ഞൾ നീരാട്ട്, അഗ്നി കാവടി, ക്ഷേത്ര ദൃശ്യങ്ങൾ"
          />

          <GalleryGrid limit={0} showFilters={true} />
        </div>
      </section>
    </>
  );
}
