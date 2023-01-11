import React from 'react'
import Button from '@useweb/ui/Button'
import Text from '@useweb/ui/Text'

export type ShowMoreButtonProps = any

export default function ShowMoreButton() {
  return (
    <Wrapper>
      <Text
        text={`Show more gaming creators`}
        sx={{
          color: 'rgba(0, 136, 55, 1)',
          fontWeight: 700,
          fontSize: 14,
          lineHeight: '21px',
          textAlign: 'center',
        }}
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Button
      data-id='ShowMoreButton'
      sx={{
        display: 'grid',
        width: '268px',
        height: '47px',
        borderRadius: '10px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '31px',
        paddingRight: '31px',
        paddingTop: '13px',
        paddingBottom: '13px',
      }}
      name='show more button'
    >
      {children}
    </Button>
  )
}
