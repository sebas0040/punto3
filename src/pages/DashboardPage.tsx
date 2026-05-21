import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import TicketList from '../components/TicketList'
import CreateTicketForm from '../components/CreateTicketForm'
import CreateTicketModal from '../components/CreateTicketModal'
import './Dashboard.css'

export default function DashboardPage() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const handleFormSuccess = () => {
    setIsModalOpen(false)
  }

  return (
    <main className="dashboard-page dashboard-page--tickets">
      <section className="dashboard-card dashboard-card--hero">
        <div>
          <p className="dashboard-card__label">Panel de tickets</p>
          <h1>Bienvenido{user ? `, ${user}` : ''}</h1>
          <p>Revisa los tickets actuales, filtra por estado, prioridad y categoría, y mantén el control de tu equipo.</p>
        </div>
        <button onClick={handleLogout}>Cerrar sesión</button>
      </section>

      <div className="dashboard-actions">
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          + Crear ticket
        </button>
      </div>

      <TicketList />

      <CreateTicketModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <CreateTicketForm onSuccess={handleFormSuccess} />
      </CreateTicketModal>
    </main>
  )
}
