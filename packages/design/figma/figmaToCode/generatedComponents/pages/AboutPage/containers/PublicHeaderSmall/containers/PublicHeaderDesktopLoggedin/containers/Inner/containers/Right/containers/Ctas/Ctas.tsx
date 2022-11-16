import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Button from './containers/Button/Button'

export default function Ctas() {
  return (
    <Wrapper>
      <Button />
      <Ellipse25 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Ctas'
      sx={{
        display: 'grid',
        width: '200px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const Ellipse25 = () => {
  return (
    <Box
      data-id='Ellipse25'
      sx={{
        '& img': { width: '50px', height: '50px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/66fe/7622/ad3e5b6857f0526861ab10d633fcd3a5?Expires=1669593600&Signature=EcXOjjL-yRq-N4JoDmhDfPRi~LKIaW7m4r~6j-8VO1WTJu6PTAQhwaulp0qMjTXUPte5G4HMgh2dtC3oWzG7i4k5bvP8JjPc9EiI6Nfa2xw40uv-gqDkwZ-A~HCVIOiN-VoVkqPtQjY9utOmkJ0hqW85UKo-QMlO77qX5qqY8XHI5MNMaRm-13osLL70X3RoQAZcWH-P6yNjkwdCRbQREHMZLCGgbw6TvT2tjX8CHE~MyFknVNJE0U~OPSwd8ROSsINIf023mEbk1G~k9FiW-zRq74VVWt7kRR0xvxsF-KKTc43ZpffZSiaLWgrOzFUYHGS4lXSdyle4dtEdKCxxcw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={50}
        height={50}
        alt='Ellipse25'
        unoptimized
      />
    </Box>
  )
}
