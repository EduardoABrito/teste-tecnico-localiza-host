import React from 'react'

// Mock todos os componentes @heroui/react com wrappers simples.
// `onPress` (API do react-aria usada pelo HeroUI) é mapeado para `onClick`
// para que testes de interação funcionem com userEvent/fireEvent.
const createMockComponent = (displayName) => {
  const Component = React.forwardRef((props, ref) => {
    const { children, className, onPress, onClick, ...rest } = props
    return React.createElement(
      'div',
      { ref, className, 'data-testid': displayName, onClick: onPress ?? onClick, ...rest },
      children,
    )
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

// AlertDialog é controlado: quando `isOpen` é false, o Root não renderiza
// nada (espelha o comportamento real do overlay).
const AlertDialogRootMock = ({ children, isOpen }) => (isOpen === false ? null : children)
AlertDialogRootMock.displayName = 'AlertDialog.Root'
const AlertDialogMock = createMockComponent('AlertDialog')
AlertDialogMock.Root = AlertDialogRootMock
;['Trigger', 'Backdrop', 'Container', 'Dialog', 'Header', 'Heading', 'Body', 'Footer', 'Icon', 'CloseTrigger'].forEach(
  (subName) => {
    AlertDialogMock[subName] = createMockComponent(`AlertDialog.${subName}`)
  },
)

module.exports = {
  Avatar: AvatarMock,
  AlertDialog: AlertDialogMock,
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
