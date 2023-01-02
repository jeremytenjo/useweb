import * as changeCase from 'change-case'

export type GetUsewebComponentWrapperProps = { name: string }

export default function getUsewebComponentWrapper(props: GetUsewebComponentWrapperProps) {
  const componentNameNoCase = changeCase.noCase(props.name)

  // components
  // TODO add Accordion
  const isForm = props.name.toLowerCase().includes('form')
  const isButton = props.name.toLowerCase().includes('button')
  const isLink = props.name.toLowerCase().includes('link')
  const isModal = props.name.toLowerCase().includes('modal')

  const wrapperComponentImport = isButton
    ? 'Button'
    : isForm
    ? 'Form'
    : isLink
    ? 'Link'
    : isModal
    ? 'Modal'
    : 'Box'

  const componentProps = isButton
    ? `name='${componentNameNoCase}'`
    : isForm
    ? `onSubmit={((formProps)=> console.log(formProps))}`
    : isLink
    ? `href='/${componentNameNoCase.toLowerCase().replace('link', '')}'`
    : isModal
    ? 'open={openModal} onClose={() => setOpenModal(false)}'
    : ''

  const componentStates = {
    reactImports: isModal ? ', { useState }' : '',
    imports: isModal ? '' : '',
    declarations: isModal ? 'const [openModal, setOpenModal] = useState(false)' : '',
  }

  const childrenSiblings = isModal
    ? '<button onClick={() => setOpenModal((s) => !s)}>Toggle Modal</button>'
    : ''

  return { wrapperComponentImport, componentProps, componentStates, childrenSiblings }
}

export type GetUsewebComponentWrapperReturn = ReturnType<typeof getUsewebComponentWrapper>
