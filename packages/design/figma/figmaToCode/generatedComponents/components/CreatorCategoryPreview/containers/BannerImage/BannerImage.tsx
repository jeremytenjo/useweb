import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export type BannerImageProps = any

export default function BannerImage() {
  return (
    <Wrapper>
      <Overlay />
      <TitleText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='BannerImage'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        height: '65px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '20px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Overlay = () => {
  return (
    <UsewebBox
      data-id='Overlay'
      sx={{
        width: '470px',
        height: '65px',
        position: 'absolute',
        left: '0px',
        top: '0px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
      }}
    ></UsewebBox>
  )
}
const TitleText = () => {
  return (
    <UsewebText
      text={`Gaming`}
      sx={{
        color: 'rgba(4, 15, 5, 1)',
        fontWeight: 700,
        fontSize: 22,
        lineHeight: '42px',
        textAlign: 'center',
      }}
    />
  )
}
