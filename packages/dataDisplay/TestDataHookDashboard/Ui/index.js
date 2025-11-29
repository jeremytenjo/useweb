import Box from '../../../_ui/src/dataDisplay/Box/src'

import Response from './Response'
import TopBar from './TopBar'

export default function Ui(data) {
  return (
    <Box sx={{ gridGap: 'm' }}>
      <TopBar {...data} />
      <Response {...data} />
    </Box>
  )
}
