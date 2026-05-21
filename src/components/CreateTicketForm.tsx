import { useEffect, useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import { useCategories, useCreateTicket } from '../api/tickets.queries'
import './CreateTicketForm.css'

interface ValidationErrors {
  [key: string]: string
}

export default function CreateTicketForm({ onSuccess }: { onSuccess?: () => void }) {
  const [titulo, setTitulo] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [prioridad, setPrioridad] = useState('MEDIA')
  const [categoriaId, setCategoriaId] = useState<string>('')
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({})
  const [apiError, setApiError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const { data: categories, isLoading: loadingCategories } = useCategories()
  const { mutate: createTicket, isPending } = useCreateTicket()

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage('')
        setTitulo('')
        setDescripcion('')
        setPrioridad('MEDIA')
        setCategoriaId('')
        onSuccess?.()
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [successMessage, onSuccess])

  const validateForm = (): boolean => {
    const errors: ValidationErrors = {}

    if (!titulo.trim()) {
      errors.titulo = 'El título es obligatorio'
    } else if (titulo.length > 150) {
      errors.titulo = 'El título no puede superar 150 caracteres'
    }

    if (!descripcion.trim()) {
      errors.descripcion = 'La descripción es obligatoria'
    }

    if (!prioridad) {
      errors.prioridad = 'La prioridad es obligatoria'
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setApiError('')

    if (!validateForm()) {
      return
    }

    createTicket(
      {
        titulo,
        descripcion,
        prioridad,
        categoriaId: categoriaId ? Number(categoriaId) : undefined,
      },
      {
        onSuccess: () => {
          setSuccessMessage('Ticket creado exitosamente')
        },
        onError: (error: Error) => {
          try {
            const errorData = JSON.parse(error.message)
            if (errorData.data && typeof errorData.data === 'object') {
              setValidationErrors(errorData.data as ValidationErrors)
            } else {
              setApiError(errorData.message || 'Error al crear el ticket')
            }
          } catch {
            setApiError(error.message || 'Error al crear el ticket')
          }
        },
      },
    )
  }

  const handleFieldChange = (field: string) => {
    if (validationErrors[field]) {
      setValidationErrors((prev) => {
        const updated = { ...prev }
        delete updated[field]
        return updated
      })
    }
  }

  return (
    <form className="create-ticket-form" onSubmit={handleSubmit}>
      <div className="create-ticket-form__header">
        <h3>Crear nuevo ticket</h3>
        <p>Completa el formulario para registrar un nuevo ticket de soporte.</p>
      </div>

      {successMessage && <div className="create-ticket-form__success">{successMessage}</div>}
      {apiError && <div className="create-ticket-form__error">{apiError}</div>}

      <div className="form-group">
        <label htmlFor="titulo">
          Título <span className="required">*</span>
        </label>
        <input
          id="titulo"
          type="text"
          value={titulo}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            setTitulo(event.target.value)
            handleFieldChange('titulo')
          }}
          placeholder="Ej: Problema con acceso a base de datos"
          maxLength={150}
          className={validationErrors.titulo ? 'error' : ''}
        />
        {validationErrors.titulo && <span className="form-error">{validationErrors.titulo}</span>}
        <span className="form-hint">{titulo.length}/150</span>
      </div>

      <div className="form-group">
        <label htmlFor="descripcion">
          Descripción <span className="required">*</span>
        </label>
        <textarea
          id="descripcion"
          value={descripcion}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => {
            setDescripcion(event.target.value)
            handleFieldChange('descripcion')
          }}
          placeholder="Describe detalladamente el problema que necesita ser atendido..."
          rows={5}
          className={validationErrors.descripcion ? 'error' : ''}
        />
        {validationErrors.descripcion && (
          <span className="form-error">{validationErrors.descripcion}</span>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="prioridad">
            Prioridad <span className="required">*</span>
          </label>
          <select
            id="prioridad"
            value={prioridad}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => {
              setPrioridad(event.target.value)
              handleFieldChange('prioridad')
            }}
            className={validationErrors.prioridad ? 'error' : ''}
          >
            <option value="BAJA">Baja</option>
            <option value="MEDIA">Media</option>
            <option value="ALTA">Alta</option>
            <option value="CRITICA">Crítica</option>
          </select>
          {validationErrors.prioridad && (
            <span className="form-error">{validationErrors.prioridad}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="categoria">Categoría</label>
          <select
            id="categoria"
            value={categoriaId}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => {
              setCategoriaId(event.target.value)
              handleFieldChange('categoriaId')
            }}
            disabled={loadingCategories}
          >
            <option value="">Sin categoría</option>
            {categories?.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nombre}
              </option>
            ))}
          </select>
          {validationErrors.categoriaId && (
            <span className="form-error">{validationErrors.categoriaId}</span>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" disabled={isPending}>
          {isPending ? 'Creando ticket...' : 'Crear ticket'}
        </button>
      </div>
    </form>
  )
}
