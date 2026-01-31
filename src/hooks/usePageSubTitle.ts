import AppContext from "layouts/context/AppContext"
import { useContext, useEffect } from "react"

const usePageSubTitle = (title: string) => {
    const { setSubTitle } = useContext(AppContext)

    useEffect(() => {
        setSubTitle(title)
    }, [title])
}

export default usePageSubTitle
