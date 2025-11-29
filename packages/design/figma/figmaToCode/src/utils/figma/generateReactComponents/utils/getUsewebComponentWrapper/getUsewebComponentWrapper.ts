import * as changeCase from 'change-case'

import type FigmaNodeProps from '../../../../../data/FigmaNodeProps'

export type GetUsewebComponentWrapperProps = { name: string; figmaNode: FigmaNodeProps }

export default function getUsewebComponentWrapper(props: GetUsewebComponentWrapperProps) {
  const componentNameNoCase = changeCase.noCase(props.name)

  // components
  const isForm = props.name.toLowerCase().includes('form')
  const isButton = props.name.toLowerCase().includes('button')
  const isLink = props.name.toLowerCase().includes('link')
  const isModal = props.name.toLowerCase().includes('modal')
  const isAccordion = props.name.toLowerCase().includes('accordion')

  const wrapperComponentImport = isButton
    ? 'Button'
    : isForm
      ? 'Form'
      : isLink
        ? 'Link'
        : isModal
          ? 'Modal'
          : isAccordion
            ? 'Accordion'
            : 'Box'

  const componentProps = isButton
    ? `name='${componentNameNoCase}'`
    : isForm
      ? `onSubmit={((formProps)=> console.log(formProps))}`
      : isLink
        ? `href='/${changeCase.paramCase(
            componentNameNoCase.toLowerCase().replace('link', ''),
          )}'`
        : isModal
          ? 'open={openModal} onClose={() => setOpenModal(false)}'
          : isAccordion
            ? `header={{ children: '${props.name}' }}`
            : ''

  const componentStates = {
    reactImports: isModal ? ', { useState }' : '',
    imports: isModal ? '' : '',
    declarations: isModal ? 'const [openModal, setOpenModal] = useState(false)' : '',
  }

  const childrenSiblings = isModal
    ? '<button onClick={() => setOpenModal((s) => !s)}>Toggle Modal</button>'
    : ''

  const resetProps = isAccordion

  return {
    wrapperComponentImport,
    componentProps,
    componentStates,
    childrenSiblings,
    resetProps,
  }
}

export type GetUsewebComponentWrapperReturn = ReturnType<typeof getUsewebComponentWrapper>
