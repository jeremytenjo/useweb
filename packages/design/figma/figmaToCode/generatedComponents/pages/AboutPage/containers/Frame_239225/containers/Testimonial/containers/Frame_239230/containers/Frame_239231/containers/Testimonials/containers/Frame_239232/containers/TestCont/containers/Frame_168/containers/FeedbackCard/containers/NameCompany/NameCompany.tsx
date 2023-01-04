import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import NameCompany1 from './containers/NameCompany/NameCompany'

export default function NameCompany() {
  return (
    <Wrapper>
      <Image />
      <NameCompany1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='NameCompany'
      sx={{
        display: 'grid',
        width: '100%',
        height: '80px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '15px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Image = () => {
  return (
    <UsewebBox
      data-id='Image'
      sx={{
        '& img': {
          width: '80px',
          height: '80px',
          borderWidth: '3px',
          borderStyle: 'solid',
          borderColor: 'rgba(62, 102, 223, 1)',
          borderRadius: '200px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/5479/7eb7/3965ae1db1be6b752a21cfa1be540f86?Expires=1673827200&Signature=oj7LLFWcF3i9svr4les3p9Dj4niBDgra5fX-VHBkIhCUJ8oohrkLlHblxIsAbGQiGPHlSofQosgQYQPH8qUAH2KU9OmYuCjAFBys5VS3WT9AYnvT7OuavvPEgZ~-ZRQg4fzYAlJ6njqGnOn3INEKM4tu~ns6jNFZGGOYlpz5mHYyjnlLL~HJ9OTG4sqgmeZP7Zb-6JocVGZ5bpvDlQs0Ya-FOEmEsdE6V1zu95MUqWSVPFcMSRSmMWM96gCTYxvLF0e7qQOfqX4lMwfIy37AF7V5yTAlGUNTHrc9TPnCsSqt1qTRdL~NxDwsrxaNWpa01k~BbTf4TIbFfSb8KIk8kg__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={80}
        height={80}
        alt='Image'
        unoptimized
      />
    </UsewebBox>
  )
}
