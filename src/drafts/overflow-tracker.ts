import { useEffect, useLayoutEffect, type RefObject } from 'react';
import { forEachOwnProperty } from '../lib-typescript/object/for-each-own-property/for-each-own-property';
import { usePod } from '../archive/pod/hooks';
import type { Pod } from '../archive/pod/pod-2026-11-24';
import { isNullish } from '../lib-typescript/nullability/is-nullish/is-nullish';
import { joinStrings } from '../lib-typescript/string/join-strings/join-strings';

type ViewportEdge = 'top' | 'bottom' | 'left' | 'right';

/** It calculates the gradient value for masking an element. */
function getGradientMaskValueFrom(startingPoint: ViewportEdge, size: number) {
  switch (startingPoint) {
    case 'top': {
      return `transparent 0px, black ${size}px`;
    }
    case 'bottom': {
      return `black calc(100% - ${size}px), transparent 100%`;
    }
    case 'left': {
      return `to right, transparent 0px, black ${size}px`;
    }
    case 'right': {
      return `to right, black calc(100% - ${size}px), transparent 100%`;
    }
  }
}

/** Calculate the value for the mask-image attribute to generate the fade effect. */
export function getOverflowFadeMask(
  top?: number | null,
  bottom?: number | null,
  left?: number | null,
  right?: number | null
) {
  if (isNullish(top)
    && isNullish(bottom)
    && isNullish(left)
    && isNullish(right)
  ) return;

  const maskValue = joinStrings(
    ', ',
    isNullish(top) ? "" : getGradientMaskValueFrom('top', top),
    isNullish(bottom) ? "" : getGradientMaskValueFrom('bottom', bottom),
    isNullish(left) ? "" : getGradientMaskValueFrom('left', left),
    isNullish(right) ? "" : getGradientMaskValueFrom('right', right)
  );

  return `linear-gradient(${maskValue})`;
}

export type OverflowOffsetDescriptor = Record<ViewportEdge, boolean>;

export function updateOverflownEdges$<E extends HTMLElement>(
  element: E,
  $pod: Pod<OverflowOffsetDescriptor>
) {

  // == element is not overflowing in any direction
  if (element.scrollHeight <= element.clientHeight && element.scrollWidth <= element.clientWidth) {
    console.log('no overflow!');
    // - decide if the pod needs to be reset
    let $shouldNotify = false;
    // - iterate over the keys, check and update if necessary
    forEachOwnProperty($pod.value, key => {
      // == all keys are false already – never flip the notify flag
      if (!$pod.value[key]) return;
      // == at least one key is true – flip the notify flag
      if (!$shouldNotify) {
        $shouldNotify = true;
      }
      // - reset true keys
      $pod.value[key] = false;
    });
    // == notify if needed
    if ($shouldNotify) {
      $pod.notify();
    }
    return;
  };

  // == element is overflowing vertically
  if (element.scrollHeight > element.clientHeight) {
    $pod.value.top = element.scrollTop > 0;
    $pod.value.bottom = element.scrollHeight - element.clientHeight - element.scrollTop >= 1;
  }

  // == element is overflowing horizontally
  if (element.scrollWidth > element.clientWidth) {
    console.log('overflowing horizontally!');
    $pod.value.left = element.scrollLeft > 0;
    $pod.value.right = element.scrollWidth - element.clientWidth - element.scrollLeft >= 1;
  }
  $pod.notify();
}

export function useOverflowTracker<C extends HTMLElement, CC extends HTMLElement>(
  container: C | null,
  contentContainer: CC | null,
) {
  // state
  const $overflownEdgesPod = usePod<OverflowOffsetDescriptor>(initialOverflownEdges);

  // - update offsets on first paint – container
  useLayoutEffect(() => {
    if (isNullish(container)) return;
    updateOverflownEdges$(container, $overflownEdgesPod);
  }, []);

  // - update offsets when content resizes - container container
  useEffect(() => {
    if (isNullish(container) || isNullish(contentContainer)) return;
    const resizeObserver = new ResizeObserver(() => {
      console.log('growing?');
      updateOverflownEdges$(container, $overflownEdgesPod);
    });
    resizeObserver.observe(contentContainer);
    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return $overflownEdgesPod;
}

export function useOverflowTracker2<C extends HTMLElement, CC extends HTMLElement>(
  containerRef: RefObject<C | null>,
  contentContainerRef: RefObject<CC | null>,
) {
  // state
  const $overflownEdgesPod = usePod<OverflowOffsetDescriptor>(initialOverflownEdges);

  // - update offsets on first paint – container
  useLayoutEffect(() => {
    const content = contentContainerRef.current;
    const container = containerRef.current;
    if (isNullish(container) || isNullish(content)) return;
    // updateOverflownEdges$(container.current, $overflownEdgesPod);

    // const resizeObserver = new ResizeObserver(entries => {
    //   for (const entry of entries) {
    //     console.log({
    //       target: entry.target,
    //       contentRect: entry.contentRect,
    //       scrollWidth: contentContainerRef.current!.scrollWidth,
    //       clientWidth: contentContainerRef.current!.clientWidth,
    //     });
    //   }
    // });

    const resizeObserver = new ResizeObserver(() => {
      console.log('growing?');
      updateOverflownEdges$(container, $overflownEdgesPod);
    });
    resizeObserver.observe(content);
    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  // - update offsets when content resizes - container container
  // useEffect(() => {
  //   if (isNullish(container.current) || isNullish(contentContainer.current)) return;

  //   const resizeObserver = new ResizeObserver(entries => {
  //     for (const entry of entries) {
  //       console.log({
  //         target: entry.target,
  //         contentRect: entry.contentRect,
  //         scrollWidth: contentContainer.current!.scrollWidth,
  //         clientWidth: contentContainer.current!.clientWidth,
  //       });
  //     }
  //   });

  //   // const resizeObserver = new ResizeObserver(() => {
  //   //   console.log('growing?');
  //   //   updateOverflownEdges$(container.current!, $overflownEdgesPod);
  //   // });
  //   resizeObserver.observe(contentContainer.current);
  //   return () => {
  //     resizeObserver.disconnect();
  //   };
  // }, []);

  return $overflownEdgesPod;
}

export const initialOverflownEdges = {
  top: false,
  bottom: false,
  left: false,
  right: false
};
