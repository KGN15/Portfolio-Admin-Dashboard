import { LayoutDashboard, Globe, Code, Clock, UploadCloudIcon } from "lucide-react"

const Sidebar = ({ activeTab, setActiveTab }) => {

    const menus = [
        { name: "ALL", icon: LayoutDashboard },
        { name: "SEO", icon: Globe },
        { name: "WEB_APP", icon: Code },
        { name: "BACKEND", icon: Code },
        { name: "FULL_STACK", icon: Code },
        { name: "LAST_12_HOURS", icon: Clock },
    ]

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-[#020617] border-r border-gray-800 p-5">

            <h2 className="text-xl font-bold mb-8 text-white">
                Admin Panel
            </h2>

            <nav className="space-y-2">
                {menus.map((menu) => {
                    const Icon = menu.icon
                    const active = activeTab === menu.name

                    return (
                        <button
                            key={menu.name}
                            onClick={() => setActiveTab(menu.name)}
                            className={`
                                w-full flex items-center gap-3 px-3 py-2 rounded-xl transition
                                ${active
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-400 hover:bg-gray-800"
                                }
                            `}
                        >
                            <Icon size={18} />
                            {menu.name.replace("_", " ")} 
                        </button>
                    )
                })}
            </nav>

        </aside>
    )
}

export default Sidebar
