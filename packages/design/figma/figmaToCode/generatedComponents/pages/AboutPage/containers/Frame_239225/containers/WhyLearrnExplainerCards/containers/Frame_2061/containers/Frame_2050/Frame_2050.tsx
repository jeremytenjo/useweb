import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

export default function Frame_2050() {
  return (
    <Wrapper>
      <Rectangle_705 />
      <GrowText />
      <LearnHowToAdvertiseAText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_2050'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '347.93px',
        height: '440.04px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '17.91044807434082px',
        gridAutoFlow: 'row',
        gridGap: '18px',
        justifyContent: 'center',
        justifyItems: 'center',
        paddingLeft: '36px',
        paddingRight: '36px',
        paddingTop: '27px',
        paddingBottom: '27px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Rectangle_705 = () => {
  return (
    <UsewebBox
      data-id='Rectangle_705'
      sx={{
        '& img': {
          width: '274.93px',
          height: '231.04px',
          color: 'rgba(237, 242, 242, 1)',
          backgroundColor: 'rgba(237, 242, 242, 1)',
          borderRadius: '7.16417932510376px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/3367/5909/b98bee46507cb0436889b8f3b85a664a?Expires=1673827200&Signature=iVPrqY6EXnIkLFVGIUURicXQzdK7c1ocHGROeL~JFZI8sHndNfZhjX~swDI5xJ0OSnR5XjGX1Bep7W79jE2c6N2WDsFgkJLGUwo2h7rntiCaI2tusFo~CQM7gUDv~TrP52N-s0dDvCwpXMCUMFUQ9cw5KPpYCcNDlvqUCIOaF9mpTDzgavB4MdgV8KO8w21y~97EiXCiuA8SM7JDOp7WelV-Ep4HdqA~oQQA2caNtJ~JLQy7evCvKKicKP7evcgxngOdb7srZVf6YmH67nS9GE2DgD3cax0Awy2UTYB2d-nZRt8KueHkkjxhMAxrHQPBrHPR7zoc-BPygvSoXKdZ6w__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={274.93}
        height={231.04}
        alt='Rectangle_705'
        unoptimized
      />
    </UsewebBox>
  )
}

const GrowText = () => {
  return (
    <UsewebText
      text={`Grow`}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        fontWeight: 700,
        fontSize: 21.492538452148438,
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}

const LearnHowToAdvertiseAText = () => {
  return (
    <UsewebText
      text={`Learn how to advertise and market your game to get players!`}
      sx={{
        color: 'rgba(124, 123, 144, 1)',
        fontWeight: 600,
        fontSize: 16.119403839111328,
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}
