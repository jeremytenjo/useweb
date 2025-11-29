import TestDataHookDashboard from '../../../../dataDisplay/TestDataHookDashboard'
import useFirebaseFunction from '../../../../serverless/firebase/firebase/src/useFirebaseFunction/src'

export function AddEntryFromUrl() {
  const url =
    'https://www.vox.com/2020/12/23/22197066/trump-pardons-russia-investigation-republicans-george-papadopoulos-duncan-hunter-chris-collins'

  const fun = useFirebaseFunction({
    name: 'crawlingGetData',
    fetchOptions: {
      body: url,
    },
  })

  return <TestDataHookDashboard dataHook={fun} />
}

export default {
  name: 'packages/crawlSite',
  component: AddEntryFromUrl,
}
