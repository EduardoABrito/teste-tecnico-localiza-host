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

// `Card` real expõe subcomponentes (`Card.Footer`, ...) — o `ClientCard` usa `Card.Footer`.
const CardMock = createNestedComponent('Card', ['Header', 'Body', 'Footer'])

// `TextField` do react-aria emite `onChange(value: string)` (não evento) e propaga
// `value`/`onBlur`/`name`/`type` para o `Input` filho via contexto. Espelhamos isso:
// o `Input` mock renderiza um `<input>` real e liga `onChange` ao valor string,
// para que testes de digitação/máscara funcionem com userEvent.
const TextFieldContext = React.createContext({})

const TextFieldMock = ({ children, value, onChange, onBlur, name, type, isInvalid, ...rest }) => {
  // `isRequired` não vira atributo DOM válido — descartamos antes de espalhar em `rest`.
  delete rest.isRequired
  return React.createElement(
    TextFieldContext.Provider,
    { value: { value, onChange, onBlur, name, type } },
    React.createElement(
      'div',
      { 'data-testid': 'TextField', 'data-invalid': isInvalid ? 'true' : undefined, ...rest },
      children,
    ),
  )
}
TextFieldMock.displayName = 'TextField'

const InputMock = ({ onChange: ownOnChange, ...rest }) => {
  const ctx = React.useContext(TextFieldContext)
  return React.createElement('input', {
    name: ctx.name,
    type: ctx.type,
    value: ctx.value ?? '',
    onChange: (event) => {
      ctx.onChange?.(event.target.value)
      ownOnChange?.(event)
    },
    onBlur: ctx.onBlur,
    ...rest,
  })
}
InputMock.displayName = 'Input'

const LabelMock = ({ children, ...rest }) => React.createElement('label', rest, children)
LabelMock.displayName = 'Label'

const FieldErrorMock = ({ children, ...rest }) =>
  React.createElement('span', { 'data-testid': 'FieldError', ...rest }, children)
FieldErrorMock.displayName = 'FieldError'

const PaginationMock = createNestedComponent('Pagination', [
  'Summary',
  'Content',
  'Item',
  'Link',
  'Previous',
  'PreviousIcon',
  'Next',
  'NextIcon',
])

// `buttonVariants` (CVA) — nos testes só precisa devolver uma className qualquer.
const buttonVariants = () => 'button'

module.exports = {
  Avatar: AvatarMock,
  AlertDialog: AlertDialogMock,
  Button: createMockComponent('Button'),
  buttonVariants,
  Dropdown: DropdownMock,
  DropdownItem: createMockComponent('DropdownItem'),
  Breadcrumbs: BreadcrumbsMock,
  Toast: createMockComponent('Toast'),
  Skeleton: createMockComponent('Skeleton'),
  Spinner: createMockComponent('Spinner'),
  HeroUIProvider: createMockComponent('HeroUIProvider'),
  Card: CardMock,
  Pagination: PaginationMock,
  TextField: TextFieldMock,
  Input: InputMock,
  Label: LabelMock,
  FieldError: FieldErrorMock,
}
