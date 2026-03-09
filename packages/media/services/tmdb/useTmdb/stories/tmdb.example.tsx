import { useEffect } from 'react'

import Image from '../../../../../_ui/src/dataDisplay/Image/src'
import Text from '../../../../../_ui/src/dataDisplay/Text/src'
import B from '../../../../../sb/variationBlock/index'

import useTmdb from '..'

export default () => {
  const { fetchTmdb, response }: any = useTmdb({
    query: 'avengers',
    apiKey: '2388873e04ec158e7436ea33b73e5002',
  })

  console.log({ response })

  useEffect(() => {
    fetchTmdb()
  }, [])

  return (
    <B title='default'>
      {response && (
        <>
          <Image src={response.posterUrl} alt='image' />
          <Text text={response.results[0].overview} sx={{ color: 'white' }} />
        </>
      )}
    </B>
  )
}
