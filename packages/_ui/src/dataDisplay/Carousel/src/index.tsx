'use client'
import React from 'react'
import Box from '@mui/material/Box'
// https://www.embla-carousel.com/examples/basic/
import useEmblaCarousel, { type EmblaOptionsType } from 'embla-carousel-react'

export type CarouselProps = EmblaOptionsType & {
  leftComponent?: any
}

// https://codesandbox.io/s/embla-carousel-default-react-88p7h?file=/src/js/EmblaCarousel.js
export default function Carousel(props: CarouselProps) {
  const [emblaRef] = useEmblaCarousel(props)

  return (
    <Box
      data-id='Carousel'
      ref={emblaRef}
      sx={{
        overflow: 'hidden',
        '& .embla__container': {
          display: 'flex',
        },
        '& .embla__slide': {
          flex: '0 0 100%',
        },
      }}
    >
      <div className='embla__container'>
        <div className='embla__slide'>Slide 1</div>
        <div className='embla__slide'>Slide 2</div>
        <div className='embla__slide'>Slide 3</div>
      </div>
    </Box>
  )
}
