import {
    AppstoreOutlined,
    DashOutlined,
    LeftOutlined,
    SyncOutlined
} from "@ant-design/icons"
import { memo, useContext, useEffect } from "react"
import { type MenuProps } from "antd"
import { Menu, Tooltip } from "antd"
import clsx from "clsx"
import Logo from "components/Logo"
import AppContext from "layouts/context/AppContext"

type MenuItem = Required<MenuProps>["items"][number]

const items: MenuItem[] = [
    {
        key: "dashboard",
        label: "Dashboard",
        icon: <AppstoreOutlined />
    },
    {
        key: "sync",
        label: "Sinkron Data",
        icon: <SyncOutlined />,
        children: [
            {
                key: "data-utama",
                label: "Data Utama"
            },
            {
                key: "rw-pendidikan",
                label: "Riwayat Pendidikan"
            }
        ]
    }
]

const Sidebar = () => {
    const { sidebarOpen, toggleSidebar, menuOpenKeys, setMenuOpenKeys } =
        useContext(AppContext)

    useEffect(() => {
        if (innerWidth > 768) toggleSidebar()
    }, [])

    const handleClick: MenuProps["onClick"] = (ev) => {
        console.log("click ", ev)
    }

    const handleOpenChange: MenuProps["onOpenChange"] = (ev) => {
        setMenuOpenKeys(ev)

        // jika sidebar tertutup maka buka dulu
        if (!sidebarOpen) toggleSidebar()
    }

    return (
        <aside
            className={clsx(
                sidebarOpen ? "open" : "closed",
                "sidebar overflow-y-hidden",
                "w-72",
                "bg-gray-100",
                "flex flex-col",
                "px-3 my-2 py-5 rounded-r-2xl"
            )}
        >
            <div
                className={clsx(
                    "sidebar-header",
                    "h-16 flex items-center gap-3",
                    "text-sm py-2 px-2 font-bold"
                )}
            >
                <Logo className="sidebar-logo h-full" />
                <span className={clsx("sidebar-header-title")}>
                    LIKE BKD <DashOutlined /> V3.0
                </span>
            </div>

            {/* tombol open sidebar ketika dimobile */}
            <Tooltip
                placement="top"
                title={
                    sidebarOpen ? "Sembunyikan Sidebar" : "Tampilkan Sidebar"
                }
            >
                <button
                    className={clsx(
                        sidebarOpen ? "ms-auto" : "mx-auto",
                        "arrow-toggle-btn",
                        "rounded-full size-8 border border-gray-200 bg-white",
                        "flex items-center justify-center",
                        "transition-all"
                    )}
                    onClick={toggleSidebar}
                >
                    <LeftOutlined className="text-xs arrow-toggle-btn-icon" />
                </button>
            </Tooltip>

            {/* navigasi */}
            <p className="mt-4 mb-2 text-gray-600 px-2 text-sm">MENU</p>

            <nav className="flex-1">
                <Menu
                    className="h-full border-0!"
                    defaultSelectedKeys={["dashboard"]}
                    onClick={handleClick}
                    openKeys={menuOpenKeys}
                    onOpenChange={handleOpenChange}
                    mode="inline"
                    items={items}
                />
            </nav>
        </aside>
    )
}

export default memo(Sidebar)
