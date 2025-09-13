import { Helmet } from 'react-helmet-async'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { toast } from 'sonner'
import { Link, useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'

import { registerRestaurant } from '@/api/register-restaurant'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const signUpForm = z.object({
  restaurantName: z.string().nonempty(),
  managerName: z.string().nonempty(),
  phone: z.string().nonempty(),
  email: z.string().email()
})

type SignUpForm = z.infer<typeof signUpForm>

export function SignUp() {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { isSubmitting }
  } = useForm<SignUpForm>({ resolver: zodResolver(signUpForm) })

  const { mutateAsync: registerRestaurantFn } = useMutation({
    mutationFn: registerRestaurant
  })

  async function handleSignUp({
    restaurantName,
    managerName,
    phone,
    email
  }: SignUpForm) {
    try {
      await registerRestaurantFn({ restaurantName, managerName, phone, email })
      toast.success('Cadastro realizado com sucesso!', {
        action: {
          label: 'Login',
          onClick: () => navigate('/sign-in?email=' + email)
        }
      })
    } catch {
      toast.error('Erro ao realizar cadastro')
    }
  }

  return (
    <>
      <Helmet title="Cadastro" />
      <div className="p-8">
        <Button variant="ghost" asChild className="absolute top-8 right-8">
          <Link to="/sign-in">Já tenho conta</Link>
        </Button>
        <div className="flex w-[350px] flex-col justify-center gap-6">
          <div className="flex flex-col gap-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">Cadastrar</h1>
            <p className="text-muted-foreground text-sm">
              Seja um parceiro da pizza.shop
            </p>
          </div>

          <form onSubmit={handleSubmit(handleSignUp)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="restaurant-name">Nome do estabelecimento</Label>
              <Input
                id="restaurant-name"
                type="text"
                {...register('restaurantName')}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="manager-name">Nome do gerente</Label>
              <Input
                id="manager-name"
                type="text"
                {...register('managerName')}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register('email')} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Telefone</Label>
              <Input id="phone" type="tel" {...register('phone')} />
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              Criar conta
            </Button>

            <p className="text-muted-foreground px-6 text-center text-sm leading-relaxed">
              Ao continuar, você concorda com os nossos{' '}
              <span className="cursor-pointer underline underline-offset-2">
                Termos e Condições de Uso
              </span>{' '}
              e{' '}
              <span className="cursor-pointer underline underline-offset-2">
                Política de Privacidade
              </span>
            </p>
          </form>
        </div>
      </div>
    </>
  )
}
