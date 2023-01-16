// forked from https://github.com/DevPanther/better-react-carousel
import React, { useState, useCallback, useEffect, useRef, useMemo } from 'react'
import styled from 'styled-components'
// import smoothscroll from 'smoothscroll-polyfill'

import useResponsiveLayout from './hooks/responsiveLayoutHook'
import { addResizeHandler, removeResizeHandler } from './utils/resizeListener'
import ArrowButton from './components/ArrowButton'
import Dot from './components/Dot'

const Container = styled.div`
  position: relative;
`

const RailWrapper = styled.div`
  overflow: hidden;
  margin: ${({ showDots }) => (showDots ? '0 20px 15px 20px' : '0 20px')};

  @media screen and (max-width: ${({ mobileBreakpoint }) => mobileBreakpoint}px) {
    overflow-x: auto;
    margin: 0;
    scroll-snap-type: ${({ scrollSnap }) => (scrollSnap ? 'x mandatory' : '')};
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`

const Rail = styled.div`
  display: grid;
  grid-column-gap: ${({ gap }) => `${gap}px`};
  position: relative;
  transition: transform 0.5s cubic-bezier(0.2, 1, 0.3, 1) 0s;
  grid-template-columns: ${({ page }) => `repeat(${page}, 100%)`};
  transform: ${({ currentPage, gap }) =>
    `translateX(calc(${-100 * currentPage}% - ${gap * currentPage}px))`};

  @media screen and (max-width: ${({ mobileBreakpoint }) => mobileBreakpoint}px) {
    padding-left: ${({ gap }) => `${gap}px`};
    grid-template-columns: ${({ page }) => `repeat(${page}, 90%)`};
    grid-column-gap: ${({ cols, rows, gap }) =>
      `calc(${(cols * rows - 1) * 90}% + ${cols * rows * gap}px)`};
    transform: translateX(0);
  }
`

const CAROUSEL_ITEM = 'CAROUSEL_ITEM'

export const Item = styled.div`
  scroll-snap-align: ${({ scrollSnap }) => (scrollSnap ? 'center' : '')};
`

const ItemSet = styled.div`
  display: grid;
  grid-template-columns: ${({ cols }) => `repeat(${cols}, 1fr)`};
  grid-template-rows: ${({ rows }) => `repeat(${rows}, 1fr)`};
  grid-gap: ${({ gap }) => `${gap}px`};

  @media screen and (max-width: ${({ mobileBreakpoint }) => mobileBreakpoint}px) {
    grid-template-columns: ${({ cols, rows }) => `repeat(${cols * rows}, 100%)`};
    grid-template-rows: 1fr;

    &:last-of-type > ${/* sc-sel */ Item}:last-of-type {
      padding-right: ${({ gap }) => `${gap}px`};
      margin-right: ${({ gap }) => `-${gap}px`};
    }
  }
`

const Dots = styled.div`
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  bottom: -12px;
  height: 10px;
  width: 100%;
  line-height: 10px;
  text-align: center;

  @media screen and (max-width: ${({ mobileBreakpoint }) => mobileBreakpoint}px) {
    display: none;
  }
`

export type CarouselProps = {
  cols?: number
  rows?: number
  gap?: number | string
  loop?: boolean
  scrollSnap?: boolean
  hideArrow?: boolean
  showDots?: boolean
  dotColorActive?: string
  dotColorInactive?: string
  responsiveLayout?: any
  mobileBreakpoint?: number
  arrowLeft?: any
  arrowRight?: any
  dot?: any
  containerClassName?: string
  containerStyle?: any
  children?: any
}

export default function Carousel({
  cols: colsProp = 1,
  rows: rowsProp = 1,
  gap: gapProp = 10,
  loop: loopProp = false,
  scrollSnap = true,
  hideArrow = false,
  showDots = false,
  dotColorActive = '#795548',
  dotColorInactive = '#ccc',
  responsiveLayout,
  mobileBreakpoint = 767,
  arrowLeft,
  arrowRight,
  dot,
  containerClassName = '',
  containerStyle = {},
  children,
}: CarouselProps) {
  const [currentPage, setCurrentPage] = useState(0)
  const [cols, setCols] = useState(colsProp)
  const [rows, setRows] = useState(rowsProp)
  const [gap, setGap] = useState(0)
  const [loop, setLoop] = useState(loopProp)
  const [railWrapperWidth, setRailWrapperWidth] = useState(0)
  const [hasSetResizeHandler, setHasSetResizeHandler] = useState(false)
  const railWrapperRef = useRef<any>(null)
  const breakpointSetting = useResponsiveLayout(responsiveLayout) as any
  const randomKey = useMemo(() => `${Math.random()}-${Math.random()}`, [])

  // useEffect(() => {
  // smoothscroll.polyfill()
  // }, [])

  const handleRailWrapperResize = useCallback(() => {
    railWrapperRef.current && setRailWrapperWidth(railWrapperRef.current.offsetWidth)
  }, [railWrapperRef])

  const setResizeHandler = useCallback(() => {
    addResizeHandler(`gapCalculator-${randomKey}`, handleRailWrapperResize)
    setHasSetResizeHandler(true)
  }, [randomKey, handleRailWrapperResize])

  const rmResizeHandler = useCallback(() => {
    removeResizeHandler(`gapCalculator-${randomKey}`)
    setHasSetResizeHandler(false)
  }, [randomKey])

  const parseGap = useCallback(
    (gap) => {
      let parsed = gap
      let shouldSetResizeHandler = false

      if (typeof gap !== 'number') {
        switch (/\D*$/.exec(gap)?.[0]) {
          case 'px': {
            parsed = +gap.replace('px', '')
            break
          }
          case '%': {
            const wrapperWidth =
              railWrapperWidth || railWrapperRef.current
                ? railWrapperRef.current.offsetWidth
                : 0

            parsed = (wrapperWidth * gap.replace('%', '')) / 100
            shouldSetResizeHandler = true
            break
          }
          default: {
            parsed = 0
            console.error(`Doesn't support the provided measurement unit: ${gap}`)
          }
        }
      }

      shouldSetResizeHandler && !hasSetResizeHandler && setResizeHandler()
      !shouldSetResizeHandler && hasSetResizeHandler && rmResizeHandler()
      return parsed
    },
    [
      railWrapperWidth,
      railWrapperRef,
      hasSetResizeHandler,
      setResizeHandler,
      rmResizeHandler,
    ],
  )

  useEffect(() => {
    const { cols, rows, gap, loop } = breakpointSetting || {}
    setCols(cols || colsProp)
    setRows(rows || rowsProp)
    setGap(parseGap(gap || gapProp))
    setLoop(loop || loopProp)
    setCurrentPage(0)
  }, [breakpointSetting, colsProp, rowsProp, gapProp, loopProp, parseGap])

  const itemList = useMemo(
    () =>
      React.Children.toArray(children).filter(
        (child: any) => child.type.displayName === CAROUSEL_ITEM,
      ),
    [children],
  )

  const itemAmountPerSet = cols * rows
  const itemSetList = useMemo(
    () =>
      itemList.reduce((result: any[], item, i) => {
        const itemComponent = (
          <Item key={i} scrollSnap={scrollSnap}>
            {item}
          </Item>
        )

        if (i % itemAmountPerSet === 0) {
          result.push([itemComponent])
        } else {
          result[result.length - 1].push(itemComponent)
        }

        return result
      }, []),
    [itemList, itemAmountPerSet, scrollSnap],
  )

  const page = Math.ceil(itemList.length / itemAmountPerSet)

  const handlePrev = useCallback(() => {
    setCurrentPage((p) => {
      const prevPage = p - 1
      if (loop && prevPage < 0) {
        return page - 1
      }

      return prevPage
    })
  }, [loop, page])

  const handleNext = useCallback(
    (isMobile = false) => {
      const railWrapper = railWrapperRef.current
      if (isMobile && railWrapper) {
        if (!scrollSnap) {
          return
        }

        const { scrollLeft, offsetWidth, scrollWidth } = railWrapper
        railWrapper.scrollBy({
          top: 0,
          left:
            loop && scrollLeft + offsetWidth >= scrollWidth
              ? -scrollLeft
              : scrollLeft === 0
              ? gap + (offsetWidth - gap) * 0.9 - (offsetWidth * 0.1 - gap * 1.1) / 2
              : (offsetWidth - gap) * 0.9 + gap,
          behavior: 'smooth',
        })
      } else {
        setCurrentPage((p) => {
          const nextPage = p + 1
          if (nextPage >= page) {
            return loop ? 0 : p
          }

          return nextPage
        })
      }
    },
    [loop, page, gap, railWrapperRef, scrollSnap],
  )

  const turnToPage = useCallback((page) => {
    setCurrentPage(page)
  }, [])

  return (
    <Container className={containerClassName} style={containerStyle}>
      <ArrowButton
        type='prev'
        mobileBreakpoint={mobileBreakpoint}
        hidden={hideArrow || (!loop && currentPage <= 0)}
        CustomBtn={arrowLeft}
        onClick={handlePrev}
      />
      <RailWrapper
        mobileBreakpoint={mobileBreakpoint}
        scrollSnap={scrollSnap}
        showDots={showDots}
        ref={railWrapperRef}
      >
        <Rail
          cols={cols}
          rows={rows}
          page={page}
          gap={gap}
          currentPage={currentPage}
          mobileBreakpoint={mobileBreakpoint}
        >
          {itemSetList.map((set, i) => (
            <ItemSet
              key={i}
              cols={cols}
              rows={rows}
              gap={gap}
              mobileBreakpoint={mobileBreakpoint}
            >
              {set}
            </ItemSet>
          ))}
        </Rail>
      </RailWrapper>
      {showDots && (
        <Dots mobileBreakpoint={mobileBreakpoint}>
          {[...Array(page)].map((_, i) => (
            <Dot
              key={i}
              index={i}
              isActive={i === currentPage}
              dotColorInactive={dotColorInactive}
              dotColorActive={dotColorActive}
              dot={dot}
              onClick={turnToPage}
            />
          ))}
        </Dots>
      )}
      <ArrowButton
        type='next'
        mobileBreakpoint={mobileBreakpoint}
        hidden={hideArrow || (!loop && currentPage === page - 1)}
        CustomBtn={arrowRight}
        onClick={handleNext.bind(null, false)}
      />
    </Container>
  )
}

Item.displayName = CAROUSEL_ITEM
Carousel.Item = Item
