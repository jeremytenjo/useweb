export type TaskProps<ResultProps = any> = {
  fn: (props?: any) => Promise<ResultProps>
  title: string
  noBail?: boolean
  onError?: (props: { error: any }) => any
  onLoading?: (props: { loading: boolean }) => any
}

export default async function task<ResultProps = any>(
  props: TaskProps<ResultProps>,
): Promise<ResultProps> {
  props.onLoading && props.onLoading({ loading: true })
  log.progess(`${props.title}`)

  try {
    const result = await props.fn()

    // handle error return
    const potentialVars: any = result
    const errorInResult = potentialVars?.error || potentialVars?.errno

    if (errorInResult) {
      throw new Error(
        `Code: ${potentialVars.error?.code} - Message: ${potentialVars.error?.message} ${errorInResult}`,
      )
    }

    log.success(props.title)

    return result
  } catch (error: any) {
    if (props?.onError) {
      await props.onError(error)
      return undefined as any
    }

    const { errorMessage } = log.error(props.title, { error })

    if (props.noBail) return undefined as any

    throw new Error(errorMessage)
  } finally {
    props.onLoading && props.onLoading({ loading: false })
    console.log('')
  }
}

const log = {
  success: (text: string) => {
    console.log('')
    console.log(`SUCCESS: ${text}`)
  },
  progess: (text: string) => {
    console.log(`IN PROGRESS: ${text}`)
    console.log('')
  },
  error: (text: string, options: { error: any }) => {
    console.log('')
    console.log(`ERROR: ${text}`)
    const errorMessage = options.error.toString() || ''
    console.error(errorMessage)
    console.trace()

    return { errorMessage }
  },
}
