import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Info from './Info/Info'

export default function GameThumb() {
  return (
    <Wrapper>
      <Rectangle704 />
      <Info />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='GameThumb'
      sx={{
        display: 'grid',
        width: '125px',
        height: '185px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle704 = () => {
  return (
    <Box
      data-id='Rectangle704'
      sx={{
        '& img': {
          width: '125px',
          height: '125px',
          color: 'rgba(237, 242, 242, 1)',
          backgroundColor: 'rgba(237, 242, 242, 1)',
          borderRadius: '4px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/5449/cb49/a84a9ab2a06d0c5b558e05f936cd143f?Expires=1669593600&Signature=ZFcawIG7ImjVq4z-o5Bv3960jxBJu6X~i1wkq6G0DxQ29eaB-yMnVnYpvqHN6d8CbbqMpwCmiGXyOWiOsxE0zndcT0ru7KqvQLIen3L5H4~jR9headnsJarOOKQBpgYJwJ~ZwlQ1atGy3-OR9V5zgwReM4F2QT71mso~5AZeS6s~6vU9Hu35oDiZ6cpLU-sAfqDZT2jt7G5qL666IxOnc2O07PNu21ivEUfndLQLb3WBffvqlGj0glxdhIa9mtyBLYGDgVwY63LpSByHF9VoLlbo9EKyZyefQbQjV8b6e~iqSSXINu3QpJaOj7xl9U1dcmmAYO~J0T0sbR8VVUkfEw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={125}
        height={125}
        alt='Rectangle704'
        unoptimized
      />
    </Box>
  )
}
