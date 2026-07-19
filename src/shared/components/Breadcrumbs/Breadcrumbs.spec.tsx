import { render, screen } from '@testing-library/react'

import { BreadcrumbsAuto } from './Breadcrumbs.component'

describe('BreadcrumbsAuto', () => {
  it('renderiza cada página informada com o nome correspondente', () => {
    render(
      <BreadcrumbsAuto
        pages={[{ name: 'Home', href: '/' }, { name: 'Clientes', href: '/clients' }, { name: 'Detalhe' }]}
      />,
    )
    expect(screen.getByTestId('Breadcrumbs')).toBeInTheDocument()
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('Clientes')).toBeInTheDocument()
    expect(screen.getByText('Detalhe')).toBeInTheDocument()
  })

  it('renderiza sem páginas quando a lista está vazia ou indefinida', () => {
    render(<BreadcrumbsAuto />)
    expect(screen.getByTestId('Breadcrumbs')).toBeInTheDocument()
  })
})
