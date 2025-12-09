'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import Button from '@/components/Button'
import TicketCard from '@/components/TicketCard'
import Badge from '@/components/Badge'
import TicketDetailModal from '@/components/TicketDetailModal'
import { getTickets, TicketResponse } from '@/services/tickets'
import { showToast } from '@/helpers/toast'
import styles from './agent-panel.module.css'

export default function AgentPanel() {
    const router = useRouter()
    const { user, isAuthenticated, isAgent, logout, isLoading } = useAuth()
    const [tickets, setTickets] = useState<TicketResponse[]>([])
    const [filteredTickets, setFilteredTickets] = useState<TicketResponse[]>([])
    const [isLoadingTickets, setIsLoadingTickets] = useState(true)
    
    // Modal states
    const [showDetailModal, setShowDetailModal] = useState(false)
    const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null)
    
    const [filters, setFilters] = useState({
        status: 'all',
        priority: 'all',
    })

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/')
        } else if (!isLoading && !isAgent) {
            router.push('/client-panel')
        }
    }, [isAuthenticated, isAgent, isLoading, router])

    useEffect(() => {
        if (user && isAgent) {
            loadTickets()
        }
    }, [user, isAgent])

    useEffect(() => {
        applyFilters()
    }, [filters, tickets])

    const loadTickets = async () => {
        try {
            setIsLoadingTickets(true)
            const response = await getTickets()
            setTickets(response.data)
        } catch (error: any) {
            console.error('Error loading tickets:', error)
            showToast.error('Error loading tickets')
        } finally {
            setIsLoadingTickets(false)
        }
    }

    const applyFilters = () => {
        let result = [...tickets]

        if (filters.status !== 'all') {
            result = result.filter(ticket => ticket.status === filters.status)
        }

        if (filters.priority !== 'all') {
            result = result.filter(ticket => ticket.priority === filters.priority)
        }

        setFilteredTickets(result)
    }

    const handleFilterChange = (filterName: string, value: string) => {
        setFilters(prev => ({ ...prev, [filterName]: value }))
    }

    const handleViewDetails = (ticketId: string) => {
        setSelectedTicketId(ticketId)
        setShowDetailModal(true)
    }

    const handleCloseDetailModal = () => {
        setShowDetailModal(false)
        setSelectedTicketId(null)
    }

    const getStats = () => {
        return {
            total: tickets.length,
            open: tickets.filter(t => t.status === 'open').length,
            inProgress: tickets.filter(t => t.status === 'in_progress').length,
            resolved: tickets.filter(t => t.status === 'resolved').length,
            closed: tickets.filter(t => t.status === 'closed').length,
        }
    }

    const stats = getStats()

    if (isLoading || !isAgent) {
        return <div className={styles.loading}>Loading...</div>
    }

    return (
        <div className={styles.container}>
            <div className={styles.wrapper}>
                {/* Header */}
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Agent Dashboard</h1>
                        <p className={styles.subtitle}>
                            Welcome, <strong>{user?.name}</strong> - Agent
                        </p>
                    </div>
                    <Button variant="outline" onClick={logout}>
                        Sign Out
                    </Button>
                </div>

                {/* Stats */}
                <div className={styles.statsGrid}>
                    <div className={styles.statCard}>
                        <p className={styles.statLabel}>Total</p>
                        <p className={styles.statValue}>{stats.total}</p>
                    </div>
                    <div className={styles.statCard}>
                        <p className={styles.statLabel}>Open</p>
                        <p className={styles.statValue}>{stats.open}</p>
                        <Badge variant="open">Open</Badge>
                    </div>
                    <div className={styles.statCard}>
                        <p className={styles.statLabel}>In Progress</p>
                        <p className={styles.statValue}>{stats.inProgress}</p>
                        <Badge variant="in_progress">In Progress</Badge>
                    </div>
                    <div className={styles.statCard}>
                        <p className={styles.statLabel}>Resolved</p>
                        <p className={styles.statValue}>{stats.resolved}</p>
                        <Badge variant="resolved">Resolved</Badge>
                    </div>
                </div>

                {/* Filters */}
                <div className={styles.filters}>
                    <div className={styles.filterGroup}>
                        <label className={styles.filterLabel}>Status:</label>
                        <select
                            value={filters.status}
                            onChange={(e) => handleFilterChange('status', e.target.value)}
                            className={styles.filterSelect}
                        >
                            <option value="all">All</option>
                            <option value="open">Open</option>
                            <option value="in_progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                            <option value="closed">Closed</option>
                        </select>
                    </div>

                    <div className={styles.filterGroup}>
                        <label className={styles.filterLabel}>Priority:</label>
                        <select
                            value={filters.priority}
                            onChange={(e) => handleFilterChange('priority', e.target.value)}
                            className={styles.filterSelect}
                        >
                            <option value="all">All</option>
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>

                    <div className={styles.filterInfo}>
                        Showing {filteredTickets.length} of {tickets.length} tickets
                    </div>
                </div>

                {/* Tickets list */}
                <div className={styles.content}>
                    {isLoadingTickets ? (
                        <p className={styles.emptyMessage}>Loading tickets...</p>
                    ) : filteredTickets.length === 0 ? (
                        <div className={styles.emptyState}>
                            <p className={styles.emptyMessage}>
                                No tickets match the filters
                            </p>
                            <p className={styles.emptyHint}>
                                Try changing the filters to see more results
                            </p>
                        </div>
                    ) : (
                        <div className={styles.grid}>
                            {filteredTickets.map((ticket) => (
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

            {/* Ticket Detail Modal */}
            <TicketDetailModal
                isOpen={showDetailModal}
                onClose={handleCloseDetailModal}
                ticketId={selectedTicketId}
                onTicketUpdated={loadTickets}
                userCC={user?.cc || ''}
                userName={user?.name || ''}
                userEmail={user?.email || ''}
                userRole="agent"
            />
        </div>
    )
}
