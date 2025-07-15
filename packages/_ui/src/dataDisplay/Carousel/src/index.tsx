import React from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import useEmblaCarousel from 'embla-carousel-react'
import SvgIcon from '@mui/material/SvgIcon'
import type { EmblaOptionsType, EmblaPluginType } from 'embla-carousel'

export type CarouselProps = {
  slides: any[]
  gap?: Omit<BoxProps['gap'], 'number'>
  emblaOptions?: EmblaOptionsType
  plugins?: EmblaPluginType[]
  sx?: BoxProps['sx']
  navButtonsSx?: BoxProps['sx']
  hideNavButtons?: boolean
  slideVariant?: 'fullWidth' | 'centered'
}

/**
 * A carousel component that uses the Embla Carousel library.
 * @see [Docs](https://www.embla-carousel.com/api/options/)
 */
export default function Carousel(props: CarouselProps) {
  const gap = props.gap || '16px'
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

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <Box
      data-id='Carousel'
      sx={{
        position: 'relative',
        overflow: 'hidden',
        width: ['100%', 'auto'],

        // useweb Image component
        '& [data-id="Image"]': {
          display: 'grid',
        },

        ...props.sx,
      }}
    >
      <div
        data-id='Carousel_Wrapper'
        ref={emblaRef}
        style={{
          overflow: 'hidden',
        }}
      >
        <Box
          data-id='Carousel_Container'
          sx={{
            display: 'flex',
            touchAction: 'pan-y pinch-zoom',
            '& > *': {
              flex: `0 0 ${slideWidth}`,
              maxWidth: '100%',
              mr: gap,
            },
          }}
        >
          {props.slides}
        </Box>

        {!props.hideNavButtons && props?.slides?.length > 1 && (
          <>
            <NavigationButton
              data-id='PrevButton'
              onClick={scrollPrev}
              sx={{
                transform: 'rotate(180deg)',
                left: '-6px',
                right: 'auto',

                ...props.navButtonsSx,

                '& .Carousel__NavigationButtonIcon': {
                  right: 'auto',
                  left: 0,
                },
              }}
            />

            <NavigationButton
              data-id='NextButton'
              onClick={scrollNext}
              sx={{
                ...props.navButtonsSx,
              }}
            />
          </>
        )}
      </div>
    </Box>
  )
}

const NavigationButton = (props: {
  ['data-id']: string
  onClick: () => any
  sx?: BoxProps['sx']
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
        width='42'
        height='42'
        fill='none'
        viewBox='0 0 42 42'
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
        <rect width='42' height='42' fill='#BBB' rx='21' />
        <path
          fill='#000'
          d='M15.953 8.014 13 11.134l9.957 10.402L13 31.866 15.953 35l10.026-10.401L29 21.536 25.979 18.4 15.953 8v.014Z'
        />
      </SvgIcon>
    </Box>
  )
}
