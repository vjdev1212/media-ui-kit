import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'react-native-reanimated';
import { Host, RNHostView } from '@expo/ui';
import { HorizontalPager } from '@expo/ui/jetpack-compose';
import type { HorizontalPagerHandle } from '@expo/ui/jetpack-compose';
import type { NativePagerProps } from './native-pager.types';

export default function NativePager<T>({
  data,
  activeIndex,
  onIndexChange,
  onInteractionStart,
  keyExtractor,
  renderPage,
  style,
}: NativePagerProps<T>) {
  const reducedMotion = useReducedMotion();
  const pagerRef = useRef<HorizontalPagerHandle>(null);
  const visiblePageRef = useRef(activeIndex);
  const draggingRef = useRef(false);
  const scrollRequestRef = useRef(0);

  useEffect(() => {
    if (draggingRef.current || activeIndex === visiblePageRef.current || !pagerRef.current) return;
    const request = ++scrollRequestRef.current;
    const scroll = reducedMotion
      ? pagerRef.current.scrollToPage(activeIndex)
      : pagerRef.current.animateScrollToPage(activeIndex);
    scroll
      .then(() => {
        if (request === scrollRequestRef.current) visiblePageRef.current = activeIndex;
      })
      .catch((error: unknown) => {
        if (request === scrollRequestRef.current) console.error('Failed to change native carousel page:', error);
      });
    return () => { scrollRequestRef.current += 1; };
  }, [activeIndex, reducedMotion]);

  return (
    <Host style={style}>
      <HorizontalPager
        ref={pagerRef}
        initialPage={activeIndex}
        onCurrentPageChange={(page) => {
          visiblePageRef.current = page;
          onIndexChange(page);
        }}
        onDragInteraction={(kind) => {
          draggingRef.current = kind === 'start';
          if (kind === 'start') {
            scrollRequestRef.current += 1;
            onInteractionStart?.();
          }
        }}
        beyondViewportPageCount={1}
      >
        {data.map((item, index) => (
          <RNHostView key={keyExtractor(item, index)} matchContents>
            <>{renderPage(item, index)}</>
          </RNHostView>
        ))}
      </HorizontalPager>
    </Host>
  );
}
