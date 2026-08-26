import { useEffect, useRef, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './ScrollReveal.css';

gsap.registerPlugin(ScrollTrigger);

const ScrollReveal = ({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 4,
  containerClassName = '',
  textClassName = '',
  rotationEnd = 'bottom bottom',
  wordAnimationEnd = 'bottom bottom',
  /* PATCH: two additions, both documented at their use site below. Defaults
     reproduce the stock component exactly. */
  as: Tag = 'h2',
  animate = true
}) => {
  const containerRef = useRef(null);

  const splitText = useMemo(() => {
    const text = typeof children === 'string' ? children : '';
    return text.split(/(\s+)/).map((word, index) => {
      if (word.match(/^\s+$/)) return word;
      return (
        <span className="word" key={index}>
          {word}
        </span>
      );
    });
  }, [children]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    /* PATCH: reduced-motion path. Nothing is registered and no from-state is
       written, so the words render at their natural full opacity with no blur.
       Bailing out is deliberately better than jumping to the end state: the
       from-state is what makes the text unreadable, so the safe thing is never
       to write it. */
    if (!animate) return;

    const scroller = scrollContainerRef && scrollContainerRef.current ? scrollContainerRef.current : window;

    const wordElements = el.querySelectorAll('.word');

    /* PATCH: tweens are collected so cleanup can be scoped to this instance. */
    const tweens = [];

    /* PATCH: the stock component always registers the rotation trigger, even when
       there is nothing to rotate. A ScrollTrigger that scrubs 0deg to 0deg still
       costs a scroll-position callback on every frame of the scroll, and callers
       that only want the word reveal — a small paragraph next to a heading, where
       a tilt reads as a mistake — pay for it silently. */
    if (baseRotation !== 0) {
      tweens.push(
        gsap.fromTo(
          el,
          { transformOrigin: '0% 50%', rotate: baseRotation },
          {
            ease: 'none',
            rotate: 0,
            scrollTrigger: {
              trigger: el,
              scroller,
              start: 'top bottom',
              end: rotationEnd,
              scrub: true
            }
          }
        )
      );
    }

    tweens.push(
      gsap.fromTo(
        wordElements,
        { opacity: baseOpacity, willChange: 'opacity' },
        {
          ease: 'none',
          opacity: 1,
          stagger: 0.05,
          scrollTrigger: {
            trigger: el,
            scroller,
            start: 'top bottom-=20%',
            end: wordAnimationEnd,
            scrub: true
          }
        }
      )
    );

    if (enableBlur) {
      tweens.push(
        gsap.fromTo(
          wordElements,
          { filter: `blur(${blurStrength}px)` },
          {
            ease: 'none',
            filter: 'blur(0px)',
            stagger: 0.05,
            scrollTrigger: {
              trigger: el,
              scroller,
              start: 'top bottom-=20%',
              end: wordAnimationEnd,
              scrub: true
            }
          }
        )
      );
    }

    return () => {
      /* PATCH: the stock cleanup is
           ScrollTrigger.getAll().forEach(trigger => trigger.kill())
         which destroys every ScrollTrigger on the page rather than this
         component's. One instance unmounting would silently break every other
         instance, and React's development double-mount breaks it on first load.
         Only the triggers this effect created are killed. */
      for (const tween of tweens) {
        tween.scrollTrigger?.kill();
        tween.kill();
      }

      /* Killing a tween does not undo the inline styles it wrote, so they are
         cleared explicitly. Without this, a remount with `animate` false would
         inherit a paragraph frozen at `baseOpacity`. */
      gsap.set(wordElements, { clearProps: 'opacity,filter,willChange' });
      gsap.set(el, { clearProps: 'rotate,transformOrigin,transform' });
    };
  }, [
    scrollContainerRef,
    enableBlur,
    baseRotation,
    baseOpacity,
    rotationEnd,
    wordAnimationEnd,
    blurStrength,
    animate
  ]);

  return (
    /* PATCH: the stock component hardcodes an <h2> wrapping a <p>. A heading's
       content model is phrasing content only, so that markup is invalid, and it
       injects a phantom heading into the document outline wherever the effect is
       used — here the surrounding <Section> already owns the real <h2>. The tag
       is caller-controlled now; the `h2` default keeps the original behaviour
       for anyone copying this file as-is. */
    <Tag ref={containerRef} className={`scroll-reveal ${containerClassName}`}>
      <p className={`scroll-reveal-text ${textClassName}`}>{splitText}</p>
    </Tag>
  );
};

export default ScrollReveal;
