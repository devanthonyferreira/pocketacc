const Input = ({ className = "", ...props }) => {
    return (
        <input
            {...props}
            className={`w-full rounded-full border border-border bg-input px-5 py-3 text-base placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 ${className}`}
        />
    )
}

export default Input