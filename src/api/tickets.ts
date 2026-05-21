import { http } from './http'

export interface TicketResponse {
  id: number
  titulo: string
  descripcion: string
  status: string
  prioridad: string
  categoriaId: number | null
  categoriaNombre: string | null
  creadoPorId: number | null
  creadoPorUsername: string | null
  asignadoAId: number | null
  asignadoAUsername: string | null
  asignadoANombreCompleto: string | null
  createdAt: string
  updatedAt: string | null
  closedAt: string | null
}

export interface CreateTicketDto {
  titulo: string
  descripcion: string
  prioridad: string
  categoriaId?: number | null
}

export interface CategoryResponse {
  id: number
  nombre: string
  descripcion?: string
}

interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

export async function getTickets() {
  const response = await http<ApiResponse<TicketResponse[]>>('/tickets')
  return response.data
}

export async function createTicket(data: CreateTicketDto) {
  const response = await http<ApiResponse<TicketResponse>>('/tickets', {
    method: 'POST',
    body: data,
  })
  return response.data
}

export async function getCategories() {
  const response = await http<ApiResponse<CategoryResponse[]>>('/categorias')
  return response.data
}
