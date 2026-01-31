const usePrintClassIf = () => {
    return (condition: boolean, className: string) =>
        condition ? className : ""
}

export default usePrintClassIf
