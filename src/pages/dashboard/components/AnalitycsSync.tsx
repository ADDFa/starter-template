import { Card } from "antd"
import { Line, type LineConfig } from "@ant-design/charts"

interface Data {
    date: string
    type: string
    value: number
}

// build data
const types = [
    // 🔴 GAGAL
    "Gagal - Data Utama",
    "Gagal - Riwayat Pendidikan",
    "Gagal - Riwayat Jabatan",

    // 🟢 BERHASIL
    "Berhasil - Data Utama",
    "Berhasil - Riwayat Pendidikan",
    "Berhasil - Riwayat Jabatan",

    // 🟡 SISA
    "Sisa - Data Utama",
    "Sisa - Riwayat Pendidikan",
    "Sisa - Riwayat Jabatan"
]

const dates = [
    "01-Jan",
    "02-Jan",
    "03-Jan",
    "04-Jan",
    "05-Jan",
    "06-Jan",
    "07-Jan"
]

const data: Data[] = []

for (const type of types) {
    for (const date of dates) {
        let value = Math.random() * 10
        value = Math.floor(value)

        data.push({ date, type, value })
    }
}

const AnalitycsSync = () => {
    const config: LineConfig = {
        title: {
            title: "Analisis Sinkron",
            subtitle: "Hasil Sinkron 1 Minggu Terakhir"
        },
        height: 350,
        data,

        xField: "date",
        yField: "value",

        // 🎨 warna
        colorField: "type",

        point: {
            lineWidth: 2
        }
    }

    return (
        <Card className="lg:col-span-4 xl:col-span-8">
            <Line {...config} autoFit={true} />
        </Card>
    )
}

export default AnalitycsSync
