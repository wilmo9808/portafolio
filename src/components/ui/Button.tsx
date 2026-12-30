import React from 'react'
import { Link } from 'react-router-dom'
import { ButtonProps } from '@/types'
import styles from './Button.module.css'

const Button: React.FC<ButtonProps> = (props) => {
    const { children, variant = 'primary', size = 'md' } = props
    const className = `${styles.button} ${styles[variant]} ${styles[size]}`

    if (props.to !== undefined) {
        return <Link to={props.to} className={className}>{children}</Link>
    }

    if (props.href !== undefined) {
        return <a href={props.href} download={props.download} className={className}>{children}</a>
    }

    return (
        <button
            type={props.type ?? 'button'}
            className={className}
            onClick={props.onClick}
            disabled={props.disabled}
        >
            {children}
        </button>
    )
}

export default Button
