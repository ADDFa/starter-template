import AppContext from "layouts/context/AppContext"
import { useContext, useEffect } from "react"

const usePageTitle = (title: string) => {
    const { setTitle } = useContext(AppContext)

    useEffect(() => {
        setTitle(title)
    }, [title])
}

export default usePageTitle
