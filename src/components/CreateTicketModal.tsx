import type { ReactNode } from 'react'
import './CreateTicketModal.css'

interface CreateTicketModalProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
}

export default function CreateTicketModal({ isOpen, onClose, children }: CreateTicketModalProps) {
  if (!isOpen) return null

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <div className="create-ticket-modal-overlay" onClick={handleBackdropClick}>
      <div className="create-ticket-modal">
        <div className="create-ticket-modal__close">
          <button onClick={onClose} aria-label="Cerrar" className="close-btn">
            ✕
          </button>
        </div>
        <div className="create-ticket-modal__content">{children}</div>
      </div>
    </div>
  )
}
