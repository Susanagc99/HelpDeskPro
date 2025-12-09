import { InputHTMLAttributes, forwardRef } from 'react'
import styles from '@/styles/Input.module.css'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
    fullWidth?: boolean
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, fullWidth = false, className = '', ...props }, ref) => {
        const inputClasses = [
            styles.input,
            fullWidth ? styles.fullWidth : '',
            error ? styles.error : '',
            className
        ].filter(Boolean).join(' ')

        return (
            <div className={`${styles.container} ${fullWidth ? styles.fullWidth : ''}`}>
                {label && (
                    <label className={styles.label} htmlFor={props.id}>
                        {label}
                        {props.required && <span className={styles.required}> *</span>}
                    </label>
                )}
                <input
                    ref={ref}
                    className={inputClasses}
                    {...props}
                />
                {error && <span className={styles.errorMessage}>{error}</span>}
            </div>
        )
    }
)

Input.displayName = 'Input'

export default Input

