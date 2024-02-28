import React from 'react'
import Box from '@mui/material/Box'
import useEmblaCarousel from 'embla-carousel-react'
import type { BoxProps } from '@useweb/ui/Box'

export type CarouselProps = {
  slides: any[]
  options?: (typeof useEmblaCarousel)['globalOptions']
  sx?: BoxProps['sx']
  ulSx?: BoxProps['sx']
  liSx?: BoxProps['sx']
}

export default function Carousel(props: CarouselProps) {
  // https://www.embla-carousel.com/get-started/react/
  const [emblaRef] = useEmblaCarousel(props.options)

  return (
    <Box
      data-id='Carousel'
      ref={emblaRef}
      sx={{
        overflow: 'hidden',
        ...props.sx,
      }}
    >
      <Box
        data-id='Carousel_ul'
        component='ul'
        sx={{
          display: 'flex',
          listStyle: 'none',
          m: 0,
          p: 0,
          ...props.ulSx,
        }}
      >
        {props.slides.map((slide, index) => (
          <Box
            key={index}
            component='li'
            data-id='Carousel_li'
            sx={{
              flex: '0 0 100%',
              minWidth: 0,
              ...props.liSx,
            }}
          >
            {slide}
          </Box>
        ))}
      </Box>
    </Box>
  )
}
