import React from 'react'
import Box from '@useweb/ui/Box'

import InnerimageIcon from '../../../../../../icons/Innerimage/Innerimage'

export default function FrameWithImage() {
  return (
    <Wrapper>
      <InnerimageIcon
        sx={{
          width: '172.14px',
          height: '172.14px',
          backgroundImage:
            'url("https://s3-alpha-sig.figma.com/img/7eb5/b94f/0f094ff8702516fb9fcc88ddcf1c34a8?Expires=1670198400&Signature=ePVta~b4nJc-D8uzIgFw8jqYVrzLjf-AkH-5zXBc3PIMLeKIcIXRvJia8NIUMUzrKE7FeJwTt3fnkN88KN1DyiVPZR-gch8gVGGCxsLoXzDe5UKuV88ktIT2Eyv7GWM96QTFhT2DCAUL8Ja7PMCQcbhiO3UTrdRYnl-go-dmWlxEjdGsbsaW~UeV6u4mdkmNR7qqhEo45JvzVr0tuxtHdaJV2zhFMelVM70QDYB6OF-g-s0lkV00fX6JHsHPRDL3MX-b6fmHL7QTY2fo~jhf1ozB1eH2iy8kpT6S7qBTlj41rHY1PPT5xxe8vGStBST8wpGdZYupkArHlVOdxeXeHA__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA")',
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
