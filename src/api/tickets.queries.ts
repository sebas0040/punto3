import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createTicket, getCategories, getTickets, type TicketResponse } from './tickets'

export const ticketKeys = {
  all: ['tickets'] as const,
}

export const categoryKeys = {
  all: ['categories'] as const,
}

export function useTickets() {
  return useQuery<TicketResponse[]>({
    queryKey: ticketKeys.all,
    queryFn: getTickets,
    retry: 1,
    refetchOnWindowFocus: false,
  })
}

export function useCategories() {
  return useQuery({
    queryKey: categoryKeys.all,
    queryFn: getCategories,
    retry: 1,
    refetchOnWindowFocus: false,
  })
}

export function useCreateTicket() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ticketKeys.all })
    },
  })
}
