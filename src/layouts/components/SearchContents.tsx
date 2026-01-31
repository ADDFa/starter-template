import { SyncOutlined } from "@ant-design/icons"
import clsx from "clsx"
import { useEffect, type Dispatch, type SetStateAction } from "react"
import { Link } from "react-router"

interface SearchContentProps {
    contents: Record<string, any>[]
    setContents: Dispatch<SetStateAction<Record<string, any>[]>>
    keywords: string
}

const defaultContents = [
    {
        icon: <SyncOutlined className="text-xl" />,
        title: "Sinkron Riwayat Pendidikan",
        target: "rw-pendidikan"
    },
    {
        icon: <SyncOutlined className="text-xl" />,
        title: "Sinkron Riwayat Jabatan",
        target: "rw-jabatan"
    },
    {
        icon: <SyncOutlined className="text-xl" />,
        title: "Sinkron Gekar",
        target: "rw-gelar"
    },
    {
        icon: <SyncOutlined className="text-xl" />,
        title: "Sinkron Data Utama",
        target: "data-utama"
    }
]

const SearchContents = ({
    contents,
    setContents,
    keywords
}: SearchContentProps) => {
    useEffect(() => {
        const contents = defaultContents.filter((defaultContent) => {
            const stack = defaultContent.title.toLowerCase()
            const finder = keywords.toLowerCase()

            return stack.includes(finder)
        })

        setContents(contents)
    }, [keywords])

    return (
        <ul>
            {contents.map((content) => (
                <li
                    key={content.target}
                    className={clsx(
                        "border-t border-t-gray-200",
                        "last:border-b last:border-b-gray-200"
                    )}
                >
                    <Link
                        to={content.target}
                        className={clsx(
                            "flex items-center gap-3",
                            "transition-colors",
                            "text-gray-600! hover:bg-gray-100!",
                            "px-3 py-3"
                        )}
                    >
                        {content.icon} <p className="flex-1">{content.title}</p>
                    </Link>
                </li>
            ))}
        </ul>
    )
}

export default SearchContents
