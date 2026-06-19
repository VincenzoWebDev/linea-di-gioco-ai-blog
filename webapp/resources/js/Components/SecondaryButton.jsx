export default function SecondaryButton({ type = 'button', className = '', disabled, children, ...props }) {
    return (
        <button
            {...props}
            type={type}
            className={
                `inline-flex items-center px-4 py-2 bg-[#111622] border border-[#1C2333] rounded-md font-semibold text-xs text-slate-300 uppercase tracking-widest shadow-sm hover:bg-[#1C2333] hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-[#131823] disabled:opacity-25 transition ease-in-out duration-150 ${
                    disabled && 'opacity-25'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
