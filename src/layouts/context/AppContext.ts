import { createContext, type Dispatch, type SetStateAction } from "react"

interface AppContextProps {
    sidebarOpen: boolean
    toggleSidebar: () => void
    menuOpenKeys: string[]
    setMenuOpenKeys: Dispatch<SetStateAction<string[]>>
    title: string
    setTitle: Dispatch<SetStateAction<string>>
    subTitle: string
    setSubTitle: Dispatch<SetStateAction<string>>
}

const AppContext = createContext<AppContextProps>({
    sidebarOpen: false,
    toggleSidebar: () => {},
    menuOpenKeys: [],
    setMenuOpenKeys: () => {},
    title: "",
    setTitle: () => {},
    subTitle: "",
    setSubTitle: () => {}
})

export default AppContext
