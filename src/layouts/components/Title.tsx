import { useContext } from "react"
import clsx from "clsx"
import AppContext from "layouts/context/AppContext"
import usePrintClassIf from "hooks/usePrintClassIf"

interface TitleI {
    isScrolled: boolean
}

const Title = ({ isScrolled }: TitleI) => {
    const printClassIf = usePrintClassIf()

    const { title, subTitle } = useContext(AppContext)

    return (
        <div
            className={clsx(
                "sticky top-0 bg-inherit z-30",
                printClassIf(isScrolled, "shadow-xs")
            )}
        >
            <h1 className="ps-8 pt-6 text-xl md:text-3xl text-red-700 font-semibold">
                {title}
            </h1>
            {subTitle && (
                <p className="ps-8 pb-6 text-sm text-gray-500">{subTitle}</p>
            )}
        </div>
    )
}

export default Title
