import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export type CarsStarRatingProps = any

export default function CarsStarRating() {
  return (
    <Wrapper>
      <RatingText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='CarsStarRating'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '62px',
        height: '36px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const RatingText = () => {
  return (
    <UsewebText
      text={`Rating`}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 13,
        lineHeight: '15.732954025268555px',
        textAlign: 'left',
      }}
    />
  )
}
