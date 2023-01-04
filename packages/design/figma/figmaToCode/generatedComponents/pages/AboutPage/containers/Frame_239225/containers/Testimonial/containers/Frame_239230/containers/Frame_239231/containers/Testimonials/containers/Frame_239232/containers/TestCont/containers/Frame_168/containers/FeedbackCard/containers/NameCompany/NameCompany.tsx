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
        src='https://s3-alpha-sig.figma.com/img/c210/a521/a2da38325c10379ffc5b1c2c3dfc57f1?Expires=1673827200&Signature=CTYEQn3mZGUbxolhS5o2WlK1DV7MtXnVSjYRAZbWatWxbqtqMNHSrsflJOkV-T0Rnjh2-mY-pf4amyFS1YH~u68d50KZyHtm~1up5BQ3AstZSgnpiY~lBqRZ-dL~w3jPED1bhpt5xiBb7labQwMd9zeZhd1z5aX0L4zxwsjD0jlG0rQUN3Fs-YzKqaeOuuOXy4UPQN~KtGL9fqUtdP4LjDlBdrpMRf3uErKkq9BC-Zvuym4T2PX16C7A6vZpWckSlc-8feQP9uoYMOAhbyxN8vcgaLboIHrA8K~05VCiWQxHlyu3E61sqo8eIFoajZMyvs1JUFyKcBMzG9D7ouL7SA__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={80}
        height={80}
        alt='Image'
        unoptimized
      />
    </UsewebBox>
  )
}
