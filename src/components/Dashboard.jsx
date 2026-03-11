import { useEffect, useState } from 'react'
import axios from 'axios'
import AdminLayout from "../layout/AdminLayout"
import DataCard from './DataCard'
import { Link } from 'react-router-dom'


const MESSAGE_API = import.meta.env.VITE_MESSAGE_API

const Dashboard = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState("")
  const [search, setSearch] = useState("")

  const filteredItems = items
    .filter(item => {
      if (activeTab === "ALL") return true
      if (activeTab === "LAST_12_HOURS") {
        const messageTime = new Date(item.createdAt)
        const twelveHoursAgo = new Date(Date.now() - 12 * 60 * 60 * 1000)
        return messageTime >= twelveHoursAgo
      }
      return item.service === activeTab
    })
    .filter(item =>
      search
        ? Object.values(item).some(val =>
          String(val).toLowerCase().includes(search.toLowerCase())
        )
        : true
    )


  useEffect(() => {
    const controller = new AbortController()

    const load = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await axios.get(MESSAGE_API, {
          withCredentials: true,
          signal: controller.signal,
        })

        setItems(response?.data?.messageStak || [])
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError(err?.response?.data?.message || err?.message || 'Failed to load messages.')
        }
      } finally {
        setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [])

  return (
    <AdminLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div className="p-6 max-w-5xl mx-auto">

          
        {/* Header + Search */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h1 className="text-3xl font-bold">{activeTab}</h1>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full sm:w-64 px-4 py-2 rounded-lg border border-gray-700 bg-[#0d1117]/90 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Link to={"/project"} className='bg-gradient-to-r text-center from-blue-600 to-cyan-500 hover:shadow-[0_0_20px_rgba(56,189,248,0.6)] hover:scale-[1.03] active:scale-95 w-60 py-3 rounded-xl font-semibold transition-all'>Uplode Project</Link>
        </div>


        {/* States */}
        {loading && <p className="text-gray-400 text-center py-10">Loading messages...</p>}
        {error && <p className="text-red-500 text-center py-10">{error}</p>}
        {!loading && filteredItems.length === 0 && !error && <p className="text-gray-400 text-center py-10">No messages found.</p>}

        

        {/* Messages */}
        <div className="flex flex-col gap-6">
          {filteredItems.map((item, index) => (
            <DataCard
              key={item?._id || index}
              title={item?.name || "No Name"}
              timestamp={item.createdAt} 
              data={{
                Email: item.email,
                Phone: item.phone,
                whatsapp: item.whatsapp,
                social: item.socialLink,
                Service: item.service,
                Budget: item.budget,
                Timeline: item.timeline,
                Details: item.details,
              }}
            />

          ))}
        </div>
      </div>
    </AdminLayout>
  )
}

export default Dashboard
