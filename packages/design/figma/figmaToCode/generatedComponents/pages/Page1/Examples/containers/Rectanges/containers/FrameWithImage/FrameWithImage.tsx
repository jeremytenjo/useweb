import React from 'react'
import Box from '@useweb/ui/Box'

import InnerimageIcon from '../../../../../../../icons/Innerimage/Innerimage'

export default function FrameWithImage() {
  return (
    <Wrapper>
      <InnerimageIcon
        sx={{
          width: '172.14px',
          height: '172.14px',
          backgroundImage:
            'url("https://s3-alpha-sig.figma.com/img/7eb5/b94f/0f094ff8702516fb9fcc88ddcf1c34a8?Expires=1669593600&Signature=G0ym1GFVMmcxEQrDdRT1y4-keKTpkscoQhzMJ2BAPjGxFmAnMF8jVjWYrpibI-dZWNEsRFSv6-JImqbWtKUVdIFlrIh71Ntv0rjo~falokL~QMiDb7fJa3v3EBYeR8eNxoRSEiWV4~8S2wIHgbFsiY6-en7h8u02CRi4MD1-e885ZeNjtbDDdBYufgC2kWU2arpHgqfBi403R8kbRaF4bncWAH3JPh8ek-1izKLenivJ2yM3aoK89CdlXbB4k3d9xmu7B002OXjz-2xkdXXFbs9pThcIPwnOf8aW7VHEM7FfDh~7sdpPQqRUeOXVvmIwcBV2yHLPw0dk2VoQM~L2sQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA")',
          borderRadius: '4.485788345336914px',
        }}
        viewBox='0 0 172.14208984375 172.14208984375'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='FrameWithImage'
      sx={{
        display: 'grid',
        width: '173px',
        height: '173px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
