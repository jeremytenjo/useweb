import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import PlayButtonVideoIcon from '../../../../../../icons/PlayButtonVideo/PlayButtonVideo'

export default function IntroVideo() {
  return (
    <Wrapper>
      <Videoplacholder />
      <PlayButtonVideoIcon
        sx={{
          width: '68px',
          height: '68px',
          position: 'absolute',
          left: '262px',
          top: '188px',
        }}
        viewBox='0 0 68 68'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IntroVideo'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '592px',
        height: '444.5px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}

const Videoplacholder = () => {
  return (
    <Box
      data-id='Videoplacholder'
      sx={{
        '& img': { width: '592px', height: '444.5px', borderRadius: '16px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/798c/d22a/d24267d6ced85793a61bce3c16029be7?Expires=1671408000&Signature=gK-mmBYpRGjh3pK3kRioWQE-GEmNHiLtRmrVqrGb9aUOX0kCD2TBMef4dBCXJzYakZubEJvzJdhSoIQWkfHtX-RLgt39Hu74oda4nLJlyDBgUKp~1u3lR7pIT93MDJgXE5sqhon14fgLq4lpuHz8mZavPP06jJZte04eHpaS9CXt77IJoJakP45xHjSHnIM9codPCmvcqUf46xRbIfUvnZz0rn2XZ~OEgJdsm~1XheDQGlXBg32XFTzDueRQroemptaDKCoOAYIy2~EgqJdVjB9ja0pN75ZNUCOwofsXZ40dXWDMr7jXm0kIGA8C8XVjuJX0mi2y9o-ze6yPuSvaDQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={592}
        height={444.5}
        alt='Videoplacholder'
        unoptimized
      />
    </Box>
  )
}
