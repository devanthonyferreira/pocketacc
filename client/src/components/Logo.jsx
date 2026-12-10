const Logo = ({ size = 32, showName = true, className = "" }) => {
    return (
        <div className={`flex items-center gap-2 ${className}`}
            role={showName ? undefined : "img"}
            aria-label={showName ? undefined : "PocketAcc"}
        >
            <svg
                width={size}
                height={size}
                viewBox="0 0 48 48"
                aria-hidden="true"
            >
                {/* moeda */}
                <circle cx="24" cy="14" r="9" className="fill-accent" />
                <circle cx="24" cy="14" r="5.5" fill="none" strokeWidth="1.5" className="stroke-on-primary/35" />

                {/* bolso */}
                <path d="M7 17h34v10c0 9.5-7.6 17-17 17S7 36.5 7 27z" className="fill-primary" />

                {/* costura */}
                <path
                    d="M11.5 21.5h25V27c0 7-5.6 12.5-12.5 12.5S11.5 34 11.5 27z"
                    fill="none"
                    strokeWidth="1.4"
                    strokeDasharray="2.2 2.4"
                    className="stroke-on-primary/40"
                />
            </svg>

            {showName && (
                <span className="font-display text-xl tracking-tight">
                    <span className="font-bold">pocket</span>
                    <span className="font-normal text-muted">acc</span>
                </span>
            )}
        </div>
    )
}

export default Logo