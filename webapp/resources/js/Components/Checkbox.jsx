export default function Checkbox({ className = '', ...props }) {
    return (
        <input
            {...props}
            type="checkbox"
            className={
                'rounded border-[#1C2333] bg-[#0E1116] text-indigo-600 shadow-sm focus:ring-indigo-500 focus:ring-offset-[#131823] ' +
                className
            }
        />
    );
}
