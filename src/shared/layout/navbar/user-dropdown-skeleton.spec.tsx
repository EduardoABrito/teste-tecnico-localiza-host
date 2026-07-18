import { render, screen } from '@testing-library/react'

import { UserDropdownSkeleton } from './user-dropdown-skeleton.component'

describe('UserDropdownSkeleton', () => {
  it('renderiza o skeleton com data-testid esperado', () => {
    render(<UserDropdownSkeleton />)
    expect(screen.getByTestId('user-dropdown-skeleton')).toBeInTheDocument()
  })
})
