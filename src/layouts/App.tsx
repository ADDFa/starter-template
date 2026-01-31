import { useCallback, useEffect, useRef, useState } from "react"
import { Outlet } from "react-router"
import Sidebar from "./components/Sidebar"
import Header from "./components/Header"
import clsx from "clsx"
import AppContext from "./context/AppContext"
import Title from "./components/Title"
import useDocumentTitle from "hooks/useDocumentTitle"

const App = () => {
    const mainRef = useRef<HTMLElement>(null)

    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [menuOpenKeys, setMenuOpenKeys] = useState<string[]>([])
    const [title, setTitle] = useState("Integrasi SIASN - BKD")
    const [subTitle, setSubTitle] = useState("")
    const [isScrolled, setIsScroller] = useState(false)

    useDocumentTitle(`${title} - Integrasi SIASN - BKD`)

    useEffect(() => {
        const el = mainRef.current
        if (!el) return

        const onScroll = () => {
            setIsScroller(el.scrollTop > 0)
        }

        el.addEventListener("scroll", onScroll)

        return () => {
            el?.removeEventListener("scroll", onScroll)
        }
    }, [mainRef.current])

    const toggleSidebar = useCallback(() => {
        setSidebarOpen((curr) => {
            // jika sidebar terbuka maka tutup menu
            if (curr) setMenuOpenKeys([])

            return !curr
        })
    }, [])

    return (
        <AppContext.Provider
            value={{
                sidebarOpen,
                toggleSidebar,
                menuOpenKeys,
                setMenuOpenKeys,
                title,
                setTitle,
                subTitle,
                setSubTitle
            }}
        >
            <div className="flex h-screen overflow-hidden">
                <Sidebar />

                {/* content */}
                <div
                    className={clsx(
                        "flex-1",
                        "flex flex-col",
                        "overflow-hidden"
                    )}
                >
                    <Header />

                    <main
                        ref={mainRef}
                        className={clsx(
                            "flex-1",
                            "bg-gray-100 mb-2 ms-3 me-1 rounded-2xl",
                            "overflow-y-auto"
                        )}
                    >
                        <Title isScrolled={isScrolled} />
                        <Outlet />
                    </main>
                </div>
            </div>
        </AppContext.Provider>
    )
}

export default App
