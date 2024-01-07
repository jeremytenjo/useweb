import React from 'react'
import Box from '@mui/material/Box'
import useEmblaCarousel from 'embla-carousel-react'

export type CarouselProps = {
  slides: any[]
  options?: (typeof useEmblaCarousel)['globalOptions']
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
      }}
    >
      <Box
        data-id='Carousel_ul'
        component='ul'
        sx={{
          display: 'flex',
        }}
      >
        {props.slides.map((slide, index) => (
          <Box
            key={index}
            data-id='Carousel_li'
            sx={{
              flex: '0 0 100%',
              minWidth: 0,
            }}
          >
            {slide}
          </Box>
        ))}
      </Box>
    </Box>
  )
}
