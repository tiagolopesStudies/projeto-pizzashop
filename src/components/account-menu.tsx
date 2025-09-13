import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Building, ChevronDown, LogOut } from 'lucide-react'

import { signOut } from '../api/sign-out'
import { getProfile } from '../api/get-profile'
import { getManagedRestaurant } from '../api/get-managed-restaurant'
import { Button } from './ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel
} from './ui/dropdown-menu'
import { Skeleton } from './ui/skeleton'
import { StoreProfileDialog } from './store-profile-dialog'
import { Dialog, DialogTrigger } from './ui/dialog'

export function AccountMenu() {
  const navigate = useNavigate()

  const { data: profileData, isLoading: isProfileLoading } = useQuery({
    queryFn: getProfile,
    queryKey: ['profile']
  })

  const { data: restaurantData, isLoading: isRestaurantLoading } = useQuery({
    queryFn: getManagedRestaurant,
    queryKey: ['managed-restaurant']
  })

  const { mutateAsync: signOutFunction, isPending: isSigningOut } = useMutation(
    {
      mutationFn: signOut,
      onSuccess: () => {
        navigate('/sign-in', { replace: true })
      }
    }
  )

  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="flex items-center gap-2 select-none"
          >
            {isRestaurantLoading ? (
              <Skeleton className="width-40 h-4" />
            ) : (
              restaurantData?.name
            )}
            <ChevronDown className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel className="flex flex-col">
            {isProfileLoading ? (
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-24" />
              </div>
            ) : (
              <>
                <span>{profileData?.name}</span>
                <span className="text-muted-foreground text-xs font-normal">
                  {profileData?.email}
                </span>
              </>
            )}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DialogTrigger className="w-full">
            <DropdownMenuItem>
              <Building className="mr-2 size-4" />
              <span>Perfil da loja</span>
            </DropdownMenuItem>
          </DialogTrigger>
          <DropdownMenuItem
            className="text-rose-500 dark:text-rose-400"
            disabled={isSigningOut}
            onClick={() => signOutFunction()}
          >
            <LogOut className="mr-2 size-4 text-rose-500 dark:text-rose-400" />
            <span>Sair</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <StoreProfileDialog closeDialog={() => setIsDialogOpen(false)} />
    </Dialog>
  )
}
