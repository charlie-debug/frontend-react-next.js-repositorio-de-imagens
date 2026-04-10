interface ButtonProps {
    label?: string
    style?: string
    onClick?: (event: any) => void
    type?: "submit" | "button" | "reset" 
}

export const Button: React.FC<ButtonProps> = ({ label, style, onClick, type }: ButtonProps) => {
    return (
        <button className={`${style} text-white px-4 py-2 rounded-lg`}
            type={type}
            onClick={onClick} >
            {label}
        </button>
    )
}