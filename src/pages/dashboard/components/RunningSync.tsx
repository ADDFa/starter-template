import { Card, Table, Tag } from "antd"
import { format } from "date-fns"
import { useEffect, useState, type Key } from "react"

const { Column } = Table

interface DataType {
    key: Key
    waktu: string
    jenis: string
    status: string
}

const generateData = () => {
    const statuses = ["Berhasil", "Gagal"]
    const types = [
        "Riwayat Jabatan",
        "Data Utama",
        "Riwayat Pendidikan",
        "Riwayat Golongan"
    ]
    const data: DataType[] = []

    for (let i = 0; i <= 9; i++) {
        const randomStatusIndex =
            Math.ceil(Math.random() * 10) % statuses.length
        const randomTypeIndex = Math.ceil(Math.random() * 10) % types.length
        const time = new Date().setTime(
            new Date().getMilliseconds() +
                (randomStatusIndex + randomTypeIndex) * 1000
        )

        data.push({
            key: i,
            jenis: types[randomTypeIndex],
            status: statuses[randomStatusIndex],
            waktu: `${format(time, "yyyy-MM-dd HH:mm")} WIB`
        })
    }

    return data
}

const RunningSync = () => {
    const [data, setData] = useState<DataType[]>([])

    useEffect(() => {
        const updateData = () => setData(generateData())

        updateData() // initial load
        const intervalId = setInterval(updateData, 3000)

        return () => {
            clearInterval(intervalId)
        }
    }, [])

    return (
        <Card className="lg:col-span-4">
            <h6 className="font-semibold text-xl text-red-700">
                <span className="italic">Realtime</span> Sinkron
            </h6>
            <p className="mt-1 text-xs font-medium text-gray-400">
                Data ini realtime - diambil setiap 3 detik
            </p>

            <Table<DataType>
                dataSource={data}
                pagination={{ pageSize: 10, hideOnSinglePage: true }}
                className="mt-5"
            >
                <Column
                    title="Jenis"
                    dataIndex="jenis"
                    key="jenis"
                    className="text-xs!"
                />
                <Column
                    title="Waktu"
                    dataIndex="waktu"
                    key="waktu"
                    className="text-xs!"
                />
                <Column
                    title="Status"
                    dataIndex="status"
                    key="status"
                    align="center"
                    className="text-xs! text-center"
                    render={(value) => {
                        const color = value === "Berhasil" ? "green" : "yellow"
                        return <Tag color={color}>{value}</Tag>
                    }}
                />
            </Table>
        </Card>
    )
}

export default RunningSync
