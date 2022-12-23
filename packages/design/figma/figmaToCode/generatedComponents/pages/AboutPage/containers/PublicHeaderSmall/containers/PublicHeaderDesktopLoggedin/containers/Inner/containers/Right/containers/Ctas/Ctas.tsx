import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Button from './containers/Button/Button'

export default function Ctas() {
  return (
    <Wrapper>
      <Button />
      <Ellipse_25 />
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

const Ellipse_25 = () => {
  return (
    <Box
      data-id='Ellipse_25'
      sx={{
        '& img': { width: '50px', height: '50px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/66fe/7622/ad3e5b6857f0526861ab10d633fcd3a5?Expires=1672617600&Signature=plRhA4Nr9hQNU2nPZFulUW5d6zRd2~DvLGyfGpYo6z0vGSr8IvvEITAujS7qS7YUDePYH-VMmq98dwR3yY87kGMAOXVzDq3OihxlWVehIK9OH-HC~2lwiQvZAAp3rCLhf3caVYd~~0EKKh~tlKndI9esgf6DNSqKDBMOTwvVJ2g~aABG1~IfdARy9RrvT4P5Et96bl9mXhHbdWLl0AIq3dYZXGMBBxZfKMrOL6bQerYhPViDf4ZieO8IbBX8lcuY5snQvd1JY6EFjnBBjpiR6hEH4BMcu-HUiH80mYJeOQ8X1rWEf-FRZSXGgOhGOp0wHCpsf~SVp7tJK17U86wn6Q__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={50}
        height={50}
        alt='Ellipse_25'
        unoptimized
      />
    </Box>
  )
}
