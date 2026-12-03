'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import SpiderLilyPixel from './SpiderLilyPixel';

const photos = [
  {
    src: '/lens-work/lens-01.jpeg',
    width: 1200,
    height: 1600,
    tag: 'Hardware',
    alt: 'Robotics chassis with wheels and exposed wiring on a workbench',
  },
  {
    src: '/lens-work/lens-02.jpeg',
    width: 899,
    height: 1599,
    tag: 'Hardware',
    alt: 'Circuit board with soldered controllers and connectors',
  },
  {
    src: '/lens-work/lens-03.jpeg',
    width: 1200,
    height: 1600,
    tag: 'Field ops',
    alt: 'Technician in a safety vest installing an aerial fiber cable',
  },
  {
    src: '/lens-work/lens-04.jpeg',
    width: 1200,
    height: 1600,
    tag: 'Field ops',
    alt: 'Worker in a hard hat surveying a building lobby during installation',
  },
  {
    src: '/lens-work/lens-05.jpeg',
    width: 3024,
    height: 4032,
    tag: 'Team',
    alt: 'Team portrait with robotics gear in a workshop',
  },
  {
    src: '/lens-work/lens-06.jpeg',
    width: 1296,
    height: 864,
    tag: 'Field ops',
    alt: 'Field workstation with network testing equipment on a roadside',
  },
  {
    src: '/lens-work/lens-07.jpeg',
    width: 1599,
    height: 1066,
    tag: 'Field ops',
    alt: 'Technician splicing fiber optic cable at a rack',
  },
  {
    src: '/lens-work/lens-08.jpeg',
    width: 1600,
    height: 1201,
    tag: 'Network',
    alt: 'Fiber termination panel with blue connectors and coiled patch cords',
  },
  {
    src: '/lens-work/lens-09.jpeg',
    width: 1200,
    height: 1600,
    tag: 'Network',
    alt: 'Wall-mounted rack with a coiled yellow fiber patch cable and toolkit',
  },
  {
    src: '/lens-work/lens-10.jpeg',
    width: 1600,
    height: 1201,
    tag: 'Field ops',
    alt: 'Computer lab with laptops being configured on long tables',
  },
  {
    src: '/lens-work/lens-11.jpeg',
    width: 720,
    height: 1280,
    tag: 'Network',
    alt: 'Dense red and yellow patch cabling inside a server rack',
  },
  {
    src: '/lens-work/lens-12.jpeg',
    width: 1080,
    height: 1440,
    tag: 'Field ops',
    alt: 'Technician on a ladder working on overhead cabling',
  },
  {
    src: '/lens-work/lens-13.jpeg',
    width: 1600,
    height: 898,
    tag: 'Network',
    alt: 'Network monitoring dashboard showing device status and topology',
  },
  {
    src: '/lens-work/lens-14.jpeg',
    width: 1600,
    height: 1600,
    tag: 'Design',
    alt: 'Pixel-art poster for a Zero Gravity event',
  },
  {
    src: '/lens-work/lens-15.jpeg',
    width: 1080,
    height: 1350,
    tag: 'Design',
    alt: 'Internet package promotion poster with a smiling user',
  },
  {
    src: '/lens-work/lens-16.jpeg',
    width: 1279,
    height: 1600,
    tag: 'Portrait',
    alt: 'Low-light self portrait styled like a Monday cover',
  },
  {
    src: '/lens-work/lens-17.jpeg',
    width: 1279,
    height: 1600,
    tag: 'Design',
    alt: 'Anime-style illustration poster framed as a social media post',
  },
  {
    src: '/lens-work/lens-18.jpeg',
    width: 1131,
    height: 1600,
    tag: 'Design',
    alt: 'Typographic timetable poster with weekly class rows',
  },
  {
    src: '/lens-work/lens-19.jpeg',
    width: 1279,
    height: 1600,
    tag: 'Design',
    alt: 'Indonesian independence day poster with bold typography',
  },
  {
    src: '/lens-work/lens-20.jpeg',
    width: 900,
    height: 1600,
    tag: 'Design',
    alt: 'Cyberpunk-style poster of a rider on a motorcycle',
  },
];

const pad = (value: number) => String(value).padStart(2, '0');

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isOpen = activeIndex !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback((direction: number) => {
    setActiveIndex((current) => (current === null ? current : (current + direction + photos.length) % photos.length));
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [isOpen, close, step]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section id="gallery" className="gallery-section content-section reveal-on-scroll reveal-from-left">
      <div className="section-heading">
        <div className="section-label">
          <SpiderLilyPixel className="lily-mark" />
          <span>05</span>
          <span>Lens work</span>
        </div>
        <p>
          Photography, field documentation &amp; design frames.
          <br />
          Straight from the archive.
        </p>
      </div>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <figure className="gallery-tile" key={photo.src}>
            <button
              type="button"
              className="gallery-tile__button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open photo ${index + 1}: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 760px) 92vw, (max-width: 960px) 46vw, 30vw"
                className="gallery-tile__img"
              />
              <span className="gallery-tile__num" aria-hidden="true">
                {pad(index + 1)}
              </span>
              <span className="gallery-tile__tag" aria-hidden="true">
                {photo.tag}
              </span>
            </button>
          </figure>
        ))}
      </div>
      <p className="gallery-note">{photos.length} frames. Select any image to view it full size.</p>

      {activePhoto && activeIndex !== null && createPortal(
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${activePhoto.alt}`}
          onClick={close}
        >
          <button
            type="button"
            ref={closeRef}
            className="lightbox__close"
            onClick={close}
            aria-label="Close photo viewer"
          >
            Close
          </button>
          <figure className="lightbox__figure" onClick={(event) => event.stopPropagation()}>
            <Image
              src={activePhoto.src}
              alt={activePhoto.alt}
              width={activePhoto.width}
              height={activePhoto.height}
              sizes="92vw"
              className="lightbox__img"
            />
            <figcaption className="lightbox__caption">
              <strong>
                {pad(activeIndex + 1)} / {pad(photos.length)}
              </strong>
              <span>{activePhoto.tag}</span>
            </figcaption>
          </figure>
          <div className="lightbox__controls" onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo">
              Prev
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo">
              Next
            </button>
          </div>
        </div>,
        document.body,
      )}
    </section>
  );
}
