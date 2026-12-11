import Input from "./Input"

const FormField = ({ label, id, action, ...inputProps }) => {
    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
                <label htmlFor={id} className="font-medium text-text">
                    {label}
                </label>
                {action}
            </div>
            <Input id={id} name={id} {...inputProps} />
        </div>
    )
}

export default FormField