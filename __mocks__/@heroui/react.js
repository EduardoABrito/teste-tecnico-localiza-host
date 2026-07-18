import React from 'react'

// Mock todos os componentes @heroui/react com wrappers simples
const createMockComponent = (displayName) => {
  const Component = React.forwardRef((props, ref) => {
    const { children, className, ...rest } = props
    return React.createElement('div', { ref, className, 'data-testid': displayName, ...rest }, children)
  })
  Component.displayName = displayName
  return Component
}

// Cria uma nested component factory
const createNestedComponent = (parentName, subComponents = []) => {
  const Parent = createMockComponent(parentName)
  subComponents.forEach((subName) => {
    Parent[subName] = createMockComponent(`${parentName}.${subName}`)
  })
  return Parent
}

const AvatarMock = createNestedComponent('Avatar', ['Image', 'Fallback'])
const DropdownMock = createNestedComponent('Dropdown', ['Trigger', 'Popover', 'Menu'])
const BreadcrumbsMock = createNestedComponent('Breadcrumbs', ['Item'])

module.exports = {
  Avatar: AvatarMock,
  Button: createMockComponent('Button'),
  Dropdown: DropdownMock,
  DropdownItem: createMockComponent('DropdownItem'),
  Breadcrumbs: BreadcrumbsMock,
  Toast: createMockComponent('Toast'),
  Skeleton: createMockComponent('Skeleton'),
  Spinner: createMockComponent('Spinner'),
  HeroUIProvider: createMockComponent('HeroUIProvider'),
  Card: createMockComponent('Card'),
}
