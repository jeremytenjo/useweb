import React from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import { useComponentUiTheme } from '@useweb/ui-theme'
import SvgIcon from '@mui/material/SvgIcon'
import type { EmblaCarouselType, EmblaOptionsType, EmblaPluginType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'

export type CarouselProps = {
  id: string
  slides: any[]
  gap?: Omit<BoxProps['gap'], 'number'>
  emblaOptions?: EmblaOptionsType
  plugins?: EmblaPluginType[]
  sx?: BoxProps['sx']
  navButtonsSx?: BoxProps['sx']
  hideNavButtons?: boolean
  slideVariant?: 'fullWidth' | 'centered'
  maxWidth?: BoxProps['maxWidth']
  enableCornerShadows?: boolean
  reduceNavButtonDistance?: number
  thumbnails?: {
    thumbnails: any[]
    sx?: BoxProps['sx']
    thumbnailSx?: BoxProps['sx']
    position?: 'bottom' | 'left'
    hideThumbnailPreviews?: boolean
  }
  loading?: boolean
  customSlideWidth?: (string | undefined)[]
}

/**
 * A carousel component that uses the Embla Carousel library.
 * @see [Docs](https://www.embla-carousel.com/api/options/)
 */
export default function Carousel(defaultProps: CarouselProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<CarouselProps>({
    defaultProps,
    componentName: 'Carousel',
  })
  const reduceNavButtonDistance = props.reduceNavButtonDistance || 20
  const gap = props.gap || '16px'
  const maxWidth = props.maxWidth || '100%'
  const slideWidth =
    props.slideVariant === 'centered'
      ? 'auto'
      : props.slideVariant === 'fullWidth'
        ? '100%'
        : 'auto'

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: props.slideVariant === 'centered' ? 'center' : 'start',
      ...props.emblaOptions,
    },
    props.plugins,
  )

  const setThumbnailOpacity = (p: { index: number }) => {
    const dataId = `Thumbnail_${p.index}`

    const thumbnails = document.querySelectorAll(`#${props.id} [data-id^="Thumbnail_"]`)
    thumbnails.forEach((thumb) => {
      ;(thumb as HTMLElement).style.opacity = '0.6'
    })

    const currentThumbnail = document.querySelector(`#${props.id} [data-id="${dataId}"]`)
    if (currentThumbnail) {
      ;(currentThumbnail as HTMLElement).style.opacity = '1'
    }
  }

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollPrev()
    }
  }, [emblaApi])

  const scrollNext = React.useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollNext()
    }
  }, [emblaApi])

  const scrollTo = React.useCallback(
    (p: { scrollTo: number }) => {
      if (emblaApi) {
        emblaApi.scrollTo(p.scrollTo)
      }
    },
    [emblaApi],
  )

  React.useEffect(() => {
    //  make first one opacity 1 and rest 0.4
    const thumbnails = document.querySelectorAll(`#${props.id} [data-id^="Thumbnail_"]`)

    thumbnails.forEach((thumb, index) => {
      if (index === 0) {
        ;(thumb as HTMLElement).style.opacity = '1'
      } else {
        ;(thumb as HTMLElement).style.opacity = '0.6'
      }
    })
  }, [])

  const onSelectChange = React.useCallback(
    (p: EmblaCarouselType) => {
      if (props.slides) {
        let newIndex = p.selectedScrollSnap()
        const slidesLength = props.slides?.length || 0

        if (newIndex >= slidesLength) {
          newIndex = 0
        }

        if (newIndex < 0) {
          newIndex = slidesLength - 1
        }

        // set current CarouselPagination_index color to active or inactive based on CSS variables
        const paginationElements = document.querySelectorAll(
          `#${props.id} [data-id^="CarouselPagination_"]`,
        )

        paginationElements.forEach((el, index) => {
          ;(el as HTMLElement).style.backgroundColor =
            index === newIndex
              ? 'var(--carousel-pagination-color-active)'
              : 'var(--carousel-pagination-color-inactive)'
        })

        setThumbnailOpacity({ index: newIndex })
      }
    },

    [props.slides],
  )

  React.useEffect(() => {
    if (emblaApi && props.slides) {
      emblaApi.on('select', onSelectChange)

      return () => {
        emblaApi.off('select', onSelectChange)
      }
    }
  }, [emblaApi, props.slides])

  const hasActiveThumbnails = Boolean(props?.thumbnails?.thumbnails?.length > 1)

  return (
    <Box
      data-id='Carousel'
      id={props.id}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        width: ['100%', 'auto'],

        '--carousel-pagination-color-active': 'black',
        '--carousel-pagination-color-inactive': 'lightgrey',

        ...themeStyleOverrides,

        // useweb Image component
        '& [data-id="Image"]': {
          display: 'grid',
        },

        maxWidth,
        "& [data-id='Carousel_Wrapper']": {
          maxWidth,
          ...themeStyleOverrides?.['& [data-id="Carousel_Wrapper"]'],
        },

        display: 'grid',

        ...(hasActiveThumbnails && {
          gridTemplateAreas: `
          "Carousel_Wrapper"
          "CarouselThumbnails"
          `,
        }),

        ...(hasActiveThumbnails &&
          props.thumbnails?.position === 'left' && {
            gridTemplateAreas: `
          "CarouselThumbnails Carousel_Wrapper"`,
          }),

        ...props.sx,
      }}
    >
      <div
        data-id='Carousel_Wrapper'
        ref={emblaRef}
        style={{
          overflow: 'hidden',
          position: 'relative',
          height: 'fit-content',

          ...(props.slideVariant !== 'centered' && {
            display: 'grid',
          }),

          ...(hasActiveThumbnails && {
            gridArea: 'Carousel_Wrapper',
          }),
        }}
      >
        <Box
          data-id='Carousel_Container'
          sx={{
            display: 'flex',
            touchAction: 'pan-y pinch-zoom',
            '& > *': {
              flex: `0 0 ${slideWidth}`,
              ...(props.customSlideWidth && {
                flex: props.customSlideWidth.map((w) => { return `0 0 ${w}` }),
              }),
              maxWidth: '100%',
              mr: gap,
            },
          }}
        >
          {props.slides}
        </Box>
        {Boolean(props?.thumbnails?.thumbnails?.length > 1) && (
          <Box
            data-id='CarouselPagination'
            sx={{
              display: ['flex', , 'none'],
              gap: 1,
              m: '0 auto',
              mt: 2,
            }}
          >
            {props.slides.map((_, index) => {
              return (
                <Box
                  key={index}
                  data-id={`CarouselPagination_${index}`}
                  onClick={() => { return scrollTo({ scrollTo: index }) }}
                  sx={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor:
                      index === 0
                        ? 'var(--carousel-pagination-color-active)'
                        : 'var(--carousel-pagination-color-inactive)',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s ease',
                  }}
                />
              )
            })}
          </Box>
        )}

        {Boolean(props.enableCornerShadows) && (
          <>
            <Box
              data-id='Carouse_CornerShadow'
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '32px',
                height: '100%',
                pointerEvents: 'none',
                background: `linear-gradient(90deg, rgba(3, 3, 3, 0.00) 0%, #fff 100%)`,
                transform: 'rotate(180deg)',
                zIndex: 0,
              }}
            />

            <Box
              data-id='Carouse_CornerShadow'
              sx={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '32px',
                height: '100%',
                pointerEvents: 'none',
                background: `linear-gradient(90deg, rgba(3, 3, 3, 0.00) 0%, #fff 100%)`,
                zIndex: 0,
              }}
            />
          </>
        )}
        {!props.hideNavButtons && props?.slides?.length > 1 && (
          <>
            <CarouselNavigationButton
              data-id='PrevButton'
              onClick={scrollPrev}
              sx={{
                display: ['none', , 'block'],
                transform: 'rotate(180deg)',
                left: '-6px',
                right: 'auto',
                ...(reduceNavButtonDistance && {
                  left: `calc(-6px + ${reduceNavButtonDistance}px)`,
                }),

                ...props.navButtonsSx,

                ...(props.loading && {
                  display: 'none',
                }),

                '& .Carousel__NavigationButtonIcon': {
                  right: 'auto',
                  left: 0,
                  transform: 'rotate(180deg)',
                },
              }}
            />

            <CarouselNavigationButton
              data-id='NextButton'
              onClick={scrollNext}
              sx={{
                display: ['none', , 'block'],

                ...props.navButtonsSx,

                ...(props.loading && {
                  display: 'none',
                }),

                '& .Carousel__NavigationButtonIcon': {
                  transform: 'rotate(180deg)',
                },

                ...(reduceNavButtonDistance && {
                  right: `calc(0px + ${reduceNavButtonDistance}px)`,
                  left: 'auto',
                }),
              }}
            />
          </>
        )}
      </div>

      {Boolean(props?.thumbnails?.thumbnails) && (
        <Box
          data-id='CarouselThumbnails'
          sx={{
            display: props.thumbnails?.hideThumbnailPreviews ? 'none' : 'flex',
            gap: 2,
            overflowX: 'auto',
            width: '100%',
            overflowY: 'hidden',
            mt: 2,

            ...(hasActiveThumbnails && {
              gridArea: 'CarouselThumbnails',
            }),

            ...(props.thumbnails?.position === 'left' && {
              display: 'grid',
              alignContent: 'start',
              mt: 0,
              pr: 2,
            }),

            ...props.thumbnails?.sx,
          }}
        >
          {props?.thumbnails?.thumbnails?.map((thumbnail, index) => {
            const dataId = `Thumbnail_${index}`

            return (
              <Box
                key={index}
                data-id={dataId}
                onClick={() => {
                  setThumbnailOpacity({ index })
                  scrollTo({ scrollTo: index })
                }}
                sx={{
                  cursor: 'pointer',
                  transition: 'opacity 0.2s ease',
                  opacity: index === 0 ? '1' : '0.6',
                  ...props.thumbnails?.thumbnailSx,
                }}
              >
                {thumbnail}
              </Box>
            )
          })}
        </Box>
      )}
    </Box>
  )
}

export const CarouselNavigationButton = (props: {
  ['data-id']: string
  onClick: () => any
  sx?: BoxProps['sx']
  backgroundColor?: string
  foregroundColor?: string
}) => {
  return (
    <Box
      data-id={props['data-id']}
      className='Carousel__NavigationButton'
      onClick={props.onClick}
      sx={{
        top: 0,
        right: 0,
        bottom: 0,
        position: 'absolute',
        height: '100%',
        width: '32px',
        ...props.sx,
      }}
    >
      <SvgIcon
        className='Carousel__NavigationButtonIcon'
        xmlns='http://www.w3.org/2000/svg'
        width='41'
        height='42'
        fill='none'
        viewBox='0 0 41 42'
        sx={{
          width: '26px',
          height: 'auto',
          position: 'absolute',
          top: '0px',
          bottom: '0px',
          right: 0,
          cursor: 'pointer',
          m: 'auto',
        }}
      >
        <rect
          width='41'
          height='41'
          y='41.656'
          fill={props.backgroundColor || '#292C33'}
          rx='20.5'
          transform='rotate(-90 0 41.656)'
        />
        <path
          fill='none'
          stroke={props.foregroundColor || '#fff'}
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth='2.257'
          d='m23.607 14.943-6.212 6.212 6.212 6.212'
        />
      </SvgIcon>
    </Box>
  )
}
