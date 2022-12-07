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
        justifyContent: 'center',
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
        src='https://s3-alpha-sig.figma.com/img/66fe/7622/ad3e5b6857f0526861ab10d633fcd3a5?Expires=1671408000&Signature=ZC~5w7bsp~B~TBpxfLl6j9zCOjUU5dClgdTpM105tM~ocJ3zwvxDfNmyZSmqFonNWLGZ21ut2wqU3D-VogKdIaerA6k4uWE~uWR4G5N422hkaebAPD729uEnDPy0KrsLfxbG~HULuplFpbfpeHEp6~Z~vJwZ5BWaZkXqwSi-7wrPIf~sa-5fq1uW3mRO8rZtBcP3t7pel17dUQfx7k1gvgHE3gIfdgziCHhZI7xRat0dAgmk128RzKWxy6AVJzFHdn08aNU3-LzvyyZUl2C9WpKhOEtdVklvnbKm3toH-jVlrifbzuTaBOZ-d-sbkDUi1kXXhyAzOZeG-WpuvN7VNw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={50}
        height={50}
        alt='Ellipse25'
        unoptimized
      />
    </Box>
  )
}
