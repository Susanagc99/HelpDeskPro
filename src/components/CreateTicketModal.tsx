import { useState, FormEvent } from 'react'
import Modal from './Modal'
import Input from './Input'
import Button from './Button'
import { createTicket, CreateTicketData } from '@/services/tickets'
import { showToast } from '@/helpers/toast'
import styles from '@/styles/CreateTicketModal.module.css'

interface CreateTicketModalProps {
    isOpen: boolean
    onClose: () => void
    onTicketCreated: () => void
    userCC: string
    userName: string
    userEmail: string
}

/**
 * Modal for creating new tickets
 * Used in client panel
 */
export default function CreateTicketModal({
    isOpen,
    onClose,
    onTicketCreated,
    userCC,
    userName,
    userEmail,
}: CreateTicketModalProps) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'medium' as 'low' | 'medium' | 'high',
    })
    const [isLoading, setIsLoading] = useState(false)

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const validateForm = (): boolean => {
        if (!formData.title.trim() || formData.title.length < 5) {
            showToast.error('Title must be at least 5 characters')
            return false
        }
        if (!formData.description.trim() || formData.description.length < 10) {
            showToast.error('Description must be at least 10 characters')
            return false
        }
        return true
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()

        if (!validateForm()) return

        setIsLoading(true)

        try {
            await createTicket({
                title: formData.title,
                description: formData.description,
                priority: formData.priority,
                createdBy: userCC,
                clientName: userName,
                clientEmail: userEmail,
            })

            showToast.success('Ticket created successfully')
            setFormData({ title: '', description: '', priority: 'medium' })
            onTicketCreated()
            onClose()
        } catch (error: any) {
            console.error('Error creating ticket:', error)
            const errorMessage = error.response?.data?.error || 'Error creating ticket'
            showToast.error(errorMessage)
        } finally {
            setIsLoading(false)
        }
    }

    const handleClose = () => {
        if (!isLoading) {
            setFormData({ title: '', description: '', priority: 'medium' })
            onClose()
        }
    }

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            title="Create New Ticket"
            size="md"
            footer={
                <>
                    <Button variant="outline" onClick={handleClose} disabled={isLoading}>
                        Cancel
                    </Button>
                    <Button
                        variant="primary"
                        onClick={handleSubmit}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Creating...' : 'Create Ticket'}
                    </Button>
                </>
            }
        >
            <form onSubmit={handleSubmit} className={styles.form}>
                <Input
                    label="Title"
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Briefly describe the issue"
                    required
                    fullWidth
                />

                <div className={styles.formGroup}>
                    <label className={styles.label}>
                        Description <span className={styles.required}>*</span>
                    </label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        placeholder="Describe the issue in detail"
                        className={styles.textarea}
                        rows={5}
                        required
                    />
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>
                        Priority <span className={styles.required}>*</span>
                    </label>
                    <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleInputChange}
                        className={styles.select}
                        required
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
            </form>
        </Modal>
    )
}

