import { useState, useEffect } from 'react'
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import Modal from './Modal'
import Button from './Button'
import Badge from './Badge'
import Input from './Input'
import { getTicketById, updateTicket, TicketResponse } from '@/services/tickets'
import { getCommentsByTicket, createComment, updateComment, deleteComment, CommentResponse } from '@/services/comments'
import { showToast } from '@/helpers/toast'
import { showConfirmAlert, showDeleteConfirmAlert, showSuccessAlert } from '@/helpers/alerts'
import { formatDateTime, getStatusText, getPriorityText } from '@/helpers/utils'
import styles from '@/styles/TicketDetailModal.module.css'

interface TicketDetailModalProps {
    isOpen: boolean
    onClose: () => void
    ticketId: string | null
    onTicketUpdated: () => void
    userCC: string
    userName: string
    userEmail: string
    userRole: 'client' | 'agent'
}

/**
 * Modal for viewing ticket details and comments
 * Allows adding comments and updating ticket (agents only)
 */
export default function TicketDetailModal({
    isOpen,
    onClose,
    ticketId,
    onTicketUpdated,
    userCC,
    userName,
    userEmail,
    userRole,
}: TicketDetailModalProps) {
    const [ticket, setTicket] = useState<TicketResponse | null>(null)
    const [comments, setComments] = useState<CommentResponse[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [newComment, setNewComment] = useState('')
    const [isSubmittingComment, setIsSubmittingComment] = useState(false)

    // States for agent editing ticket
    const [isEditing, setIsEditing] = useState(false)
    const [editStatus, setEditStatus] = useState<TicketResponse['status']>('open')
    const [editPriority, setEditPriority] = useState<TicketResponse['priority']>('medium')

    // States for editing comments
    const [editingCommentId, setEditingCommentId] = useState<string | null>(null)
    const [editCommentMessage, setEditCommentMessage] = useState('')

    useEffect(() => {
        if (isOpen && ticketId) {
            loadTicketData()
        }
    }, [isOpen, ticketId])

    const loadTicketData = async () => {
        if (!ticketId) return

        setIsLoading(true)
        try {
            const [ticketRes, commentsRes] = await Promise.all([
                getTicketById(ticketId),
                getCommentsByTicket(ticketId),
            ])

            setTicket(ticketRes.data)
            setComments(commentsRes.data)
            setEditStatus(ticketRes.data.status)
            setEditPriority(ticketRes.data.priority)
        } catch (error: any) {
            console.error('Error loading ticket:', error)
            showToast.error('Error loading ticket details')
        } finally {
            setIsLoading(false)
        }
    }

    const handleAddComment = async () => {
        if (!newComment.trim() || !ticketId) return

        setIsSubmittingComment(true)
        try {
            await createComment({
                ticketId,
                author: userCC,
                authorName: userName,
                authorEmail: userEmail,
                authorRole: userRole,
                message: newComment.trim(),
            })

            showToast.success('Comment added')
            setNewComment('')
            loadTicketData()
        } catch (error: any) {
            console.error('Error adding comment:', error)
            showToast.error('Error adding comment')
        } finally {
            setIsSubmittingComment(false)
        }
    }

    const handleUpdateTicket = async () => {
        if (!ticketId || !ticket) return

        const result = await showConfirmAlert(
            'Update Ticket',
            'Are you sure you want to update this ticket?'
        )

        if (!result.isConfirmed) return

        try {
            await updateTicket(ticketId, {
                status: editStatus,
                priority: editPriority,
            })

            await showSuccessAlert('Ticket Updated', 'Ticket updated successfully')
            setIsEditing(false)
            loadTicketData()
            onTicketUpdated()
        } catch (error: any) {
            console.error('Error updating ticket:', error)
            showToast.error('Error updating ticket')
        }
    }

    const handleEditComment = (comment: CommentResponse) => {
        setEditingCommentId(comment._id)
        setEditCommentMessage(comment.message)
    }

    const handleCancelEdit = () => {
        setEditingCommentId(null)
        setEditCommentMessage('')
    }

    const handleSaveEdit = async (commentId: string) => {
        if (!editCommentMessage.trim()) {
            showToast.error('Comment cannot be empty')
            return
        }

        try {
            await updateComment(commentId, editCommentMessage.trim(), userCC)
            showToast.success('Comment updated successfully')
            setEditingCommentId(null)
            setEditCommentMessage('')
            loadTicketData()
        } catch (error: any) {
            console.error('Error updating comment:', error)
            const errorMessage = error.response?.data?.error || 'Error updating comment'
            showToast.error(errorMessage)
        }
    }

    const handleDeleteComment = async (commentId: string) => {
        const result = await showDeleteConfirmAlert('this comment', {
            title: 'Delete Comment',
            text: 'Are you sure you want to delete this comment? This action cannot be undone.',
        })

        if (!result.isConfirmed) return

        try {
            await deleteComment(commentId, userCC)
            await showSuccessAlert('Comment Deleted', 'Comment deleted successfully')
            loadTicketData()
        } catch (error: any) {
            console.error('Error deleting comment:', error)
            const errorMessage = error.response?.data?.error || 'Error deleting comment'
            showToast.error(errorMessage)
        }
    }

    if (!ticket && !isLoading) return null

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Ticket Details"
            size="lg"
        >
            {isLoading ? (
                <div className={styles.loading}>Loading...</div>
            ) : ticket ? (
                <div className={styles.container}>
                    {/* Ticket Info */}
                    <div className={styles.ticketInfo}>
                        <div className={styles.header}>
                            <h3 className={styles.title}>{ticket.title}</h3>
                            <div className={styles.badges}>
                                <Badge variant={ticket.status}>{getStatusText(ticket.status)}</Badge>
                                <Badge variant={ticket.priority}>{getPriorityText(ticket.priority)}</Badge>
                            </div>
                        </div>

                        <p className={styles.description}>{ticket.description}</p>

                        <div className={styles.meta}>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>Client:</span>
                                <span className={styles.metaValue}>{ticket.clientName}</span>
                            </div>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>Created:</span>
                                <span className={styles.metaValue}>{formatDateTime(ticket.createdAt)}</span>
                            </div>
                        </div>

                        {/* Agent Controls */}
                        {userRole === 'agent' && (
                            <div className={styles.agentControls}>
                                {!isEditing ? (
                                    <Button variant="primary" size="sm" onClick={() => setIsEditing(true)}>
                                        Update Status/Priority
                                    </Button>
                                ) : (
                                    <div className={styles.editForm}>
                                        <div className={styles.editGroup}>
                                            <label className={styles.editLabel}>Status:</label>
                                            <select
                                                value={editStatus}
                                                onChange={(e) => setEditStatus(e.target.value as typeof editStatus)}
                                                className={styles.editSelect}
                                            >
                                                <option value="open">Open</option>
                                                <option value="in_progress">In Progress</option>
                                                <option value="resolved">Resolved</option>
                                                <option value="closed">Closed</option>
                                            </select>
                                        </div>

                                        <div className={styles.editGroup}>
                                            <label className={styles.editLabel}>Priority:</label>
                                            <select
                                                value={editPriority}
                                                onChange={(e) => setEditPriority(e.target.value as typeof editPriority)}
                                                className={styles.editSelect}
                                            >
                                                <option value="low">Low</option>
                                                <option value="medium">Medium</option>
                                                <option value="high">High</option>
                                            </select>
                                        </div>

                                        <div className={styles.editActions}>
                                            <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                                                Cancel
                                            </Button>
                                            <Button variant="primary" size="sm" onClick={handleUpdateTicket}>
                                                Save Changes
                                            </Button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Comments Section */}
                    <div className={styles.commentsSection}>
                        <h4 className={styles.commentsTitle}>
                            Comments ({comments.length})
                        </h4>

                        <div className={styles.commentsList}>
                            {comments.length === 0 ? (
                                <p className={styles.noComments}>No comments yet</p>
                            ) : (
                                comments.map((comment) => {
                                    const isAuthor = comment.author === userCC
                                    const isEditingThis = editingCommentId === comment._id

                                    return (
                                        <div key={comment._id} className={styles.comment}>
                                            <div className={styles.commentHeader}>
                                                <div>
                                                    <span className={styles.commentAuthor}>{comment.authorName}</span>
                                                    <Badge variant={comment.authorRole === 'agent' ? 'in_progress' : 'open'}>
                                                        {comment.authorRole}
                                                    </Badge>
                                                </div>
                                                <div className={styles.commentHeaderRight}>
                                                    <span className={styles.commentDate}>
                                                        {formatDateTime(comment.createdAt)}
                                                    </span>
                                                    {isAuthor && !isEditingThis && (
                                                        <div className={styles.commentActions}>
                                                            <button
                                                                className={styles.commentActionButton}
                                                                onClick={() => handleEditComment(comment)}
                                                                title="Edit comment"
                                                            >
                                                                <PencilIcon className={styles.icon} />
                                                            </button>
                                                            <button
                                                                className={`${styles.commentActionButton} ${styles.deleteButton}`}
                                                                onClick={() => handleDeleteComment(comment._id)}
                                                                title="Delete comment"
                                                            >
                                                                <TrashIcon className={styles.icon} />
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            {isEditingThis ? (
                                                <div className={styles.editCommentForm}>
                                                    <textarea
                                                        value={editCommentMessage}
                                                        onChange={(e) => setEditCommentMessage(e.target.value)}
                                                        className={styles.commentTextarea}
                                                        rows={3}
                                                    />
                                                    <div className={styles.editCommentActions}>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={handleCancelEdit}
                                                        >
                                                            Cancel
                                                        </Button>
                                                        <Button
                                                            variant="primary"
                                                            size="sm"
                                                            onClick={() => handleSaveEdit(comment._id)}
                                                        >
                                                            Save
                                                        </Button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <p className={styles.commentMessage}>{comment.message}</p>
                                            )}
                                        </div>
                                    )
                                })
                            )}
                        </div>

                        {/* Add Comment */}
                        <div className={styles.addComment}>
                            <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Write a comment..."
                                className={styles.commentTextarea}
                                rows={3}
                            />
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={handleAddComment}
                                disabled={!newComment.trim() || isSubmittingComment}
                            >
                                {isSubmittingComment ? 'Adding...' : 'Add Comment'}
                            </Button>
                        </div>
                    </div>
                </div>
            ) : null}
        </Modal>
    )
}

