import Badge from './Badge'
import Button from './Button'
import styles from '@/styles/TicketCard.module.css'
import { formatDateShort, getStatusText, getPriorityText } from '@/helpers/utils'

/**
 * Interface que define la estructura de datos de un ticket
 * Corresponde al modelo Ticket de MongoDB
 */
interface TicketData {
  _id: string
  title: string
  description: string
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  priority: 'low' | 'medium' | 'high'
  clientName: string
  clientEmail: string
  createdAt: string
  updatedAt: string
}

interface TicketCardProps {
  ticket: TicketData
  onViewDetails: (ticketId: string) => void
}

/**
 * Componente TicketCard
 * Tarjeta que muestra la información resumida de un ticket
 * Usada en listados tanto de cliente como de agente
 * Permite navegación rápida a detalles del ticket
 */
export default function TicketCard({ 
  ticket, 
  onViewDetails,
}: TicketCardProps) {
  return (
    <div className={styles.card}>
      {/* Header con título y badges */}
      <div className={styles.header}>
        <h3 className={styles.title}>{ticket.title}</h3>
        <div className={styles.badges}>
          <Badge variant={ticket.status}>
            {getStatusText(ticket.status)}
          </Badge>
          <Badge variant={ticket.priority}>
            {getPriorityText(ticket.priority)}
          </Badge>
        </div>
      </div>

      {/* Descripción del ticket */}
      <p className={styles.description}>
        {ticket.description}
      </p>

      {/* Información adicional */}
      <div className={styles.info}>
        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Client:</span>
          <span className={styles.infoValue}>{ticket.clientName}</span>
        </div>
        
        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Date:</span>
          <span className={styles.infoValue}>{formatDateShort(ticket.createdAt)}</span>
        </div>
      </div>

      {/* Action button */}
      <div className={styles.footer}>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => onViewDetails(ticket._id)}
        >
          View details
        </Button>
      </div>
    </div>
  )
}
