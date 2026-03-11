import Sidebar from "../components/Sidebar"

const AdminLayout = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="flex bg-[#020617] text-white">

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="ml-64 flex-1 min-h-screen">
        {children}
      </main>

    </div>
  )
}

export default AdminLayout
