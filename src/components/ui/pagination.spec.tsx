import { Pagination } from './pagination'
import { render } from '@testing-library/react'
import userEvents from '@testing-library/user-event'

const onPageChangeCallback = vi.fn()

describe('Pagination', () => {
  beforeEach(() => {
    onPageChangeCallback.mockClear()
  })

  it('should display the right amount of pages and results', () => {
    const wrapper = render(
      <Pagination
        onPageChange={() => {}}
        totalCount={200}
        perPage={10}
        pageIndex={0}
      />
    )

    expect(wrapper.getByText('Total de 200 itens')).toBeInTheDocument()
    expect(wrapper.getByText('Página 1 de 20')).toBeInTheDocument()
  })

  it('should be able to navigate to the next page', async () => {
    const wrapper = render(
      <Pagination
        onPageChange={onPageChangeCallback}
        totalCount={200}
        perPage={10}
        pageIndex={0}
      />
    )

    const nextPageButton = wrapper.getByRole('button', {
      name: 'Próxima página'
    })

    const user = userEvents.setup()
    await user.click(nextPageButton)

    expect(onPageChangeCallback).toHaveBeenCalledWith(1)
  })

  it('should be able to navigate to the previous page', async () => {
    const wrapper = render(
      <Pagination
        onPageChange={onPageChangeCallback}
        totalCount={200}
        perPage={10}
        pageIndex={1}
      />
    )

    const nextPageButton = wrapper.getByRole('button', {
      name: 'Página anterior'
    })

    const user = userEvents.setup()
    await user.click(nextPageButton)

    expect(onPageChangeCallback).toHaveBeenCalledWith(0)
  })

  it('should be able to navigate to the first page', async () => {
    const wrapper = render(
      <Pagination
        onPageChange={onPageChangeCallback}
        totalCount={200}
        perPage={10}
        pageIndex={5}
      />
    )

    const nextPageButton = wrapper.getByRole('button', {
      name: 'Primeira página'
    })

    const user = userEvents.setup()
    await user.click(nextPageButton)

    expect(onPageChangeCallback).toHaveBeenCalledWith(0)
  })

  it('should be able to navigate to the last page', async () => {
    const wrapper = render(
      <Pagination
        onPageChange={onPageChangeCallback}
        totalCount={200}
        perPage={10}
        pageIndex={0}
      />
    )

    const nextPageButton = wrapper.getByRole('button', {
      name: 'Última página'
    })

    const user = userEvents.setup()
    await user.click(nextPageButton)

    expect(onPageChangeCallback).toHaveBeenCalledWith(19)
  })
})
