import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import FrameWithImage from './containers/FrameWithImage/FrameWithImage'

export type RectangesProps = any

export default function Rectanges() {
  return (
    <Wrapper>
      <FrameWithImage />
      <ReactangleLinerarGradient />
      <ReactangleImage />
      <RectangleDropShadow />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Rectanges'
      sx={{
        display: 'grid',
        width: '1187px',
        height: '173px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const ReactangleLinerarGradient = () => {
  return (
    <UsewebBox
      data-id='ReactangleLinerarGradient'
      sx={{
        width: '318px',
        height: '143px',
        background:
          'linear-gradient(0deg, rgba(0, 154, 117, 1) 0%, rgba(18, 3, 201, 0.92) 100%)',
      }}
    ></UsewebBox>
  )
}

const ReactangleImage = () => {
  return (
    <UsewebBox
      data-id='ReactangleImage'
      sx={{
        '& img': { width: '318px', height: '143px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/0cc3/8b65/7eef3b04ece586b2b549f56c820843ab?Expires=1674432000&Signature=g2Vr2-1cNt-YHQMt18DyneG-OxTA9FAQUI2UOYPAYwZKjTqDyCVyn~ID95QoDujwF7n6KyXSv6rLa32JX7WtNSOYXHM~ubFq0Y5RviL5alzSwWhCUlRK1DHzhIK-6NDy2DfrNaMt7PZYP5PvQ468Bik~05AleJIUibtXO8Ow8DmiHmJS3UZokLL~wLY6t1gWoFs~OS5Lr25tMM7-8fLVRJZ1eB~CMnKfwW1EIkxeHCr~FPn4A8aLY~yrA22kFMjvvVHgUhZFT~FVlwNCy7ViWJ7e1-ADhH2jTbiQLY30QY4TtZQO5tB73pYVOY15q300LHnHqO5TjtdXU7SYvGzfCw__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={318}
        height={143}
        alt='ReactangleImage'
        unoptimized
      />
    </UsewebBox>
  )
}

const RectangleDropShadow = () => {
  return (
    <UsewebBox
      data-id='RectangleDropShadow'
      sx={{
        width: '318px',
        height: '143px',
        color: 'rgba(80, 235, 207, 1)',
        backgroundColor: 'rgba(80, 235, 207, 1)',
        boxShadow:
          '0px 0px 22px 2px rgba(238, 162, 48, 0.56),0px 4px 4px 0px rgba(0, 0, 0, 0.25)',
      }}
    ></UsewebBox>
  )
}
