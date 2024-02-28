import React from 'react'
import Box from '@mui/material/Box'
import type { BoxProps } from '@useweb/ui/Box'
import type { SplideProps } from '@splidejs/react-splide'
import { Splide, SplideSlide } from '@splidejs/react-splide'
import '@splidejs/react-splide/css'
import '@splidejs/react-splide/css/core'

export type CarouselProps = {
  slides: any[]
  slideKeyProp: string
  splideProps?: SplideProps
  sx?: BoxProps['sx']
}

// https://splidejs.com/guides/options/
export default function Carousel(props: CarouselProps) {
  return (
    <Box
      data-id='Carousel'
      sx={{
        ...props.sx,
        '& .splide': {
          display: 'grid',
          ...props.sx?.['& .splide'],
        },
      }}
    >
      <Splide
        {...props.splideProps}
        options={{
          gap: '20px',
          ...props.splideProps?.options,
        }}
      >
        {props.slides.map((slide) => {
          return (
            <SplideSlide key={slide?.props?.[props.slideKeyProp]}>{slide}</SplideSlide>
          )
        })}
      </Splide>
    </Box>
  )
}
