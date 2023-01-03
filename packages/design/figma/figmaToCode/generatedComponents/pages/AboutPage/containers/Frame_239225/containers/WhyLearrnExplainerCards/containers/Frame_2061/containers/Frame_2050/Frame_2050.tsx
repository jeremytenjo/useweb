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
    <UsewebBox data-id='Frame_2050' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const Rectangle_705 = () => {
  return (
    <UsewebBox
      data-id='Rectangle_705'
      sx={{
        '& img': {},
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/3367/5909/b98bee46507cb0436889b8f3b85a664a?Expires=1673827200&Signature=iVPrqY6EXnIkLFVGIUURicXQzdK7c1ocHGROeL~JFZI8sHndNfZhjX~swDI5xJ0OSnR5XjGX1Bep7W79jE2c6N2WDsFgkJLGUwo2h7rntiCaI2tusFo~CQM7gUDv~TrP52N-s0dDvCwpXMCUMFUQ9cw5KPpYCcNDlvqUCIOaF9mpTDzgavB4MdgV8KO8w21y~97EiXCiuA8SM7JDOp7WelV-Ep4HdqA~oQQA2caNtJ~JLQy7evCvKKicKP7evcgxngOdb7srZVf6YmH67nS9GE2DgD3cax0Awy2UTYB2d-nZRt8KueHkkjxhMAxrHQPBrHPR7zoc-BPygvSoXKdZ6w__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={undefined}
        height={undefined}
        alt='Rectangle_705'
        unoptimized
      />
    </UsewebBox>
  )
}

const GrowText = () => {
  return <UsewebText text={`Grow`} sx={{}} />
}

const LearnHowToAdvertiseAText = () => {
  return (
    <UsewebText
      text={`Learn how to advertise and market your game to get players!`}
      sx={{}}
    />
  )
}
