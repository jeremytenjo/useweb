import React from 'react'
import Box from '@mui/material/Box'
import type { BoxProps } from '@useweb/ui/Box'
import type { SplideProps } from '@splidejs/react-splide'
import { Splide, SplideSlide } from '@splidejs/react-splide'
import '@splidejs/react-splide/css'
import '@splidejs/react-splide/css/core'

export type CarouselProps<SlideSchema> = {
  slides: React.ReactElement<SlideSchema>[]
  slideKeyProp: (p: { slideProps: SlideSchema }) => string
  splideProps?: SplideProps
  sx?: BoxProps['sx']
}

// https://splidejs.com/guides/options/
export default function Carousel<SlideSchema>(props: CarouselProps<SlideSchema>) {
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
          const key = props.slideKeyProp({ slideProps: slide.props })

          return <SplideSlide key={key}>{slide}</SplideSlide>
        })}
      </Splide>
    </Box>
  )
}
