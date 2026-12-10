const Button = ({ children, className = "", ...props }) => {
    return (
        <button
            {...props}
            className={`w-full rounded-full bg-primary text-on-primary py-3 text-sm font-medium transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${className}`}
        >
            {children}
        </button>
    )
}

export default Button