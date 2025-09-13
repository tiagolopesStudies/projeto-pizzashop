import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'

import { queryClient } from '@/lib/react-query'
import { SignIn } from './sign-in'
import { HelmetProvider } from 'react-helmet-async'

describe('SignIn', () => {
  it('should set default email input value if email query param is present', () => {
    const email = 'teste@gmail.com'

    const wrapper = render(<SignIn />, {
      wrapper: ({ children }) => (
        <HelmetProvider>
          <MemoryRouter initialEntries={[`/sign-in?email=${email}`]}>
            <QueryClientProvider client={queryClient}>
              {children}
            </QueryClientProvider>
          </MemoryRouter>
        </HelmetProvider>
      )
    })

    expect(wrapper.getByLabelText('Email')).toHaveValue(email)
  })
})
