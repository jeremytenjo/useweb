import type { Fiber } from 'react-reconciler'

import { getReactInstanceForElement } from './getReactInstanceForElement'

export function getReactInstancesForElement(element: HTMLElement): Fiber[] {
  const instances = new Set<Fiber>()
  let instance = getReactInstanceForElement(element)

  while (instance) {
    instances.add(instance)

    instance = instance._debugOwner
  }

  return Array.from(instances)
}
