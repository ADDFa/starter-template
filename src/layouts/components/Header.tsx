import { LogoutOutlined, SearchOutlined } from "@ant-design/icons"
import { Input, Popover } from "antd"
import {
    memo,
    useState,
    type FormEventHandler,
    type MouseEventHandler
} from "react"
import SearchContents from "./SearchContents"
import clsx from "clsx"
import { useNavigate } from "react-router"

const Header = () => {
    const navigate = useNavigate()

    const [openSearch, setOpenSearch] = useState(false)
    const [contents, setContents] = useState<Record<string, any>[]>([])
    const [keywords, setKeywords] = useState("")

    const handleOpen = (open: boolean) => {
        setOpenSearch(open)
    }

    const handleSearch: FormEventHandler<HTMLInputElement> = (ev) => {
        const input = ev.currentTarget
        const keywords = input.value.toLowerCase()
        setKeywords(keywords)
    }

    const handleLogOut: MouseEventHandler<HTMLButtonElement> = () => {
        navigate("/")
    }

    return (
        <header
            className={clsx(
                "h-16 px-6 mt-2 mb-3 ms-3 me-1 rounded-2xl min-h-20",
                "flex items-center justify-between gap-3",
                " bg-gray-100"
            )}
        >
            <Popover
                trigger="focus"
                onOpenChange={handleOpen}
                open={openSearch}
                title="Cari Tugas"
                content={
                    <SearchContents
                        contents={contents}
                        setContents={setContents}
                        keywords={keywords}
                    />
                }
            >
                <div
                    className={clsx("flex bg-white", "px-4 py-1 rounded-full")}
                >
                    <SearchOutlined className="text-gray-400!" />
                    <Input
                        onInput={handleSearch}
                        placeholder="Cari Tugas"
                        className={clsx(
                            "border-0! focus:outline-none focus:shadow-none!"
                        )}
                        id="search"
                        autoComplete="off"
                    />
                </div>
            </Popover>

            <button type="button" title="Keluar" onClick={handleLogOut}>
                <LogoutOutlined className="text-xl text-red-700!" />
            </button>
        </header>
    )
}

export default memo(Header)
