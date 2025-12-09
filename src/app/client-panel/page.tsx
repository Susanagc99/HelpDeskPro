'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import Button from '@/components/Button'
import TicketCard from '@/components/TicketCard'
import Badge from '@/components/Badge'
import CreateTicketModal from '@/components/CreateTicketModal'
import TicketDetailModal from '@/components/TicketDetailModal'
import { getTickets, TicketResponse } from '@/services/tickets'
import { showToast } from '@/helpers/toast'
import styles from './client-panel.module.css'

export default function ClientPanel() {
    const router = useRouter()
    const { user, isAuthenticated, isClient, logout, isLoading } = useAuth()
    const [tickets, setTickets] = useState<TicketResponse[]>([])
    const [isLoadingTickets, setIsLoadingTickets] = useState(true)
    
    // Modal states
    const [showCreateModal, setShowCreateModal] = useState(false)
    const [showDetailModal, setShowDetailModal] = useState(false)
    const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null)

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/')
        } else if (!isLoading && !isClient) {
            router.push('/agent-panel')
        }
    }, [isAuthenticated, isClient, isLoading, router])

    useEffect(() => {
        if (user && isClient) {
            loadTickets()
        }
    }, [user, isClient])

    const loadTickets = async () => {
        if (!user) return

        try {
            setIsLoadingTickets(true)
            const response = await getTickets({ createdBy: user.cc })
            setTickets(response.data)
        } catch (error: any) {
            console.error('Error loading tickets:', error)
            showToast.error('Error loading tickets')
        } finally {
            setIsLoadingTickets(false)
        }
    }

    const handleViewDetails = (ticketId: string) => {
        setSelectedTicketId(ticketId)
        setShowDetailModal(true)
    }

    const handleCloseDetailModal = () => {
        setShowDetailModal(false)
        setSelectedTicketId(null)
    }

    if (isLoading || !isClient) {
        return <div className={styles.loading}>Loading...</div>
    }

    return (
        <div className={styles.container}>
            <div className={styles.wrapper}>
                {/* Header */}
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>My Tickets</h1>
                        <p className={styles.subtitle}>
                            Welcome, <strong>{user?.name}</strong>
                        </p>
                    </div>
                    <Button variant="outline" onClick={logout}>
                        Sign Out
                    </Button>
                </div>

                {/* Actions bar */}
                <div className={styles.actions}>
                    <Button 
                        variant="primary" 
                        onClick={() => setShowCreateModal(true)}
                    >
                        Create New Ticket
                    </Button>
                    <div className={styles.stats}>
                        <Badge variant="open">{tickets.length} Total</Badge>
                    </div>
                </div>

                {/* Tickets list */}
                <div className={styles.content}>
                    {isLoadingTickets ? (
                        <p className={styles.emptyMessage}>Loading tickets...</p>
                    ) : tickets.length === 0 ? (
                        <div className={styles.emptyState}>
                            <p className={styles.emptyMessage}>No tickets yet</p>
                            <p className={styles.emptyHint}>
                                Create your first ticket to request support
                            </p>
                        </div>
                    ) : (
                        <div className={styles.grid}>
                            {tickets.map((ticket) => (
                                <TicketCard
                                    key={ticket._id}
                                    ticket={ticket}
                                    onViewDetails={handleViewDetails}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Create Ticket Modal */}
            <CreateTicketModal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                onTicketCreated={loadTickets}
                userCC={user?.cc || ''}
                userName={user?.name || ''}
                userEmail={user?.email || ''}
            />

            {/* Ticket Detail Modal */}
            <TicketDetailModal
                isOpen={showDetailModal}
                onClose={handleCloseDetailModal}
                ticketId={selectedTicketId}
                onTicketUpdated={loadTickets}
                userCC={user?.cc || ''}
                userName={user?.name || ''}
                userEmail={user?.email || ''}
                userRole="client"
            />
        </div>
    )
}
