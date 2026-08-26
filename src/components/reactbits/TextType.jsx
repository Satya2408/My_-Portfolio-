import { useEffect, useRef, useState, createElement, useMemo, useCallback } from 'react';
import { gsap } from 'gsap';
import './TextType.css';

const TextType = ({
  text,
  as: Component = 'div',
  typingSpeed = 50,
  initialDelay = 0,
  pauseDuration = 2000,
  deletingSpeed = 30,
  loop = true,
  className = '',
  showCursor = true,
  hideCursorWhileTyping = false,
  cursorCharacter = '|',
  cursorClassName = '',
  cursorBlinkDuration = 0.5,
  textColors = [],
  variableSpeed,
  onSentenceComplete,
  startOnVisible = false,
  reverseMode = false,
  /* PATCH: `active` is an external freeze. The stock component types forever from
     the moment it mounts, which is the wrong default for anything sharing a page
     with a motion control — see the pause/play button this site ships. When it is
     false the loop stops where it stands and the caret stops blinking; flipping it
     back resumes mid-word. */
  active = true,
  ...props
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(!startOnVisible);
  const cursorRef = useRef(null);
  const containerRef = useRef(null);

  const textArray = useMemo(() => (Array.isArray(text) ? text : [text]), [text]);

  /* PATCH: the stock code indexes `textArray[currentTextIndex]` directly in three
     places, including a `.length` read during render. An empty array, or a
     shortened one arriving while the index still points past its new end, throws
     on that read. One guarded lookup, shared. */
  const currentText = textArray[currentTextIndex] ?? '';

  const getRandomSpeed = useCallback(() => {
    if (!variableSpeed) return typingSpeed;
    const { min, max } = variableSpeed;
    return Math.random() * (max - min) + min;
  }, [variableSpeed, typingSpeed]);

  const getCurrentTextColor = () => {
    if (textColors.length === 0) return 'inherit';
    return textColors[currentTextIndex % textColors.length];
  };

  /* PATCH: `onSentenceComplete` is held in a ref rather than read from the
     closure. It sits in the typing effect's dependency array upstream, so an
     inline arrow at the call site — the normal way to pass a callback — changed
     identity on every render and restarted the whole effect, clearing the pending
     timeout each time and stalling the animation. */
  const onSentenceCompleteRef = useRef(onSentenceComplete);
  useEffect(() => {
    onSentenceCompleteRef.current = onSentenceComplete;
  }, [onSentenceComplete]);

  /* PATCH: the stock observer only ever sets `isVisible` true, and only exists
     when `startOnVisible` is set. A typewriter left running off-screen re-renders
     its subtree every few tens of milliseconds, forever, for something nobody can
     see. The observer now runs unconditionally and tracks both directions, so the
     loop parks whenever the line scrolls out of view. `startOnVisible` keeps its
     one remaining job: whether typing may begin before the first intersection. */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!showCursor || !active) return;

    const el = cursorRef.current;
    if (!el) return;

    gsap.set(el, { opacity: 1 });
    const blink = gsap.to(el, {
      opacity: 0,
      duration: cursorBlinkDuration,
      repeat: -1,
      yoyo: true,
      ease: 'power2.inOut'
    });

    /* PATCH: the stock effect returns nothing, so every re-run stacks another
       infinite yoyo tween on the same element and the caret's opacity ends up
       driven by however many tweens have accumulated. */
    return () => {
      blink.kill();
      gsap.set(el, { clearProps: 'opacity' });
    };
  }, [showCursor, cursorBlinkDuration, active]);

  useEffect(() => {
    if (!isVisible || !active) return;

    let timeout;
    const processedText = reverseMode ? currentText.split('').reverse().join('') : currentText;

    const executeTypingAnimation = () => {
      if (isDeleting) {
        if (displayedText === '') {
          setIsDeleting(false);
          if (currentTextIndex === textArray.length - 1 && !loop) {
            return;
          }

          if (onSentenceCompleteRef.current) {
            onSentenceCompleteRef.current(textArray[currentTextIndex], currentTextIndex);
          }

          setCurrentTextIndex(prev => (prev + 1) % textArray.length);
          setCurrentCharIndex(0);
          timeout = setTimeout(() => {}, pauseDuration);
        } else {
          timeout = setTimeout(() => {
            setDisplayedText(prev => prev.slice(0, -1));
          }, deletingSpeed);
        }
      } else {
        if (currentCharIndex < processedText.length) {
          timeout = setTimeout(
            () => {
              setDisplayedText(prev => prev + processedText[currentCharIndex]);
              setCurrentCharIndex(prev => prev + 1);
            },
            variableSpeed ? getRandomSpeed() : typingSpeed
          );
        } else if (textArray.length >= 1) {
          if (!loop && currentTextIndex === textArray.length - 1) return;
          timeout = setTimeout(() => {
            setIsDeleting(true);
          }, pauseDuration);
        }
      }
    };

    if (currentCharIndex === 0 && !isDeleting && displayedText === '') {
      timeout = setTimeout(executeTypingAnimation, initialDelay);
    } else {
      executeTypingAnimation();
    }

    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    currentCharIndex,
    displayedText,
    isDeleting,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    textArray,
    currentText,
    currentTextIndex,
    loop,
    initialDelay,
    isVisible,
    active,
    reverseMode,
    variableSpeed
  ]);

  const shouldHideCursor =
    hideCursorWhileTyping && (currentCharIndex < currentText.length || isDeleting);

  return createElement(
    Component,
    {
      ref: containerRef,
      className: `text-type ${className}`,
      ...props
    },
    <span className="text-type__content" style={{ color: getCurrentTextColor() || 'inherit' }}>
      {displayedText}
    </span>,
    showCursor && (
      <span
        ref={cursorRef}
        className={`text-type__cursor ${cursorClassName} ${shouldHideCursor ? 'text-type__cursor--hidden' : ''}`}
      >
        {cursorCharacter}
      </span>
    )
  );
};

export default TextType;
