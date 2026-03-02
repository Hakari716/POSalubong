import { Dispatch, SetStateAction } from 'react'
import { Home, Users, CreditCard, ShoppingCart, Package, BarChart3, LogOut } from 'lucide-react'

type View = 'home' | 'customers' | 'cashier' | 'orders' | 'supplies' | 'reports'

interface SidebarProps {
  currentView: View
  setCurrentView: Dispatch<SetStateAction<View>>
}

export default function Sidebar({ currentView, setCurrentView }: SidebarProps) {
  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'cashier', label: 'Cashier', icon: CreditCard },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'supplies', label: 'Supplies', icon: Package },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
  ]

  const handleNavClick = (itemId: string) => {
    setCurrentView(itemId as View)
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-16 bg-primary border-r border-gray-border flex-col items-center py-4 gap-3">
        {/* Logo */}
        <div className="flex items-center justify-center w-10 h-10 bg-accent text-white rounded-md hover:opacity-90 transition-opacity flex-shrink-0">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
          </svg>
        </div>

        {/* Divider */}
        <div className="w-8 h-px bg-gray-border" />

        {/* Primary Navigation */}
        <nav className="flex flex-col gap-2 flex-1">
          {menuItems.map((item) => {
            const IconComponent = item.icon
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative w-14 h-14 flex items-center justify-center rounded-lg transition-all group flex-shrink-0 ${
                  currentView === item.id
                    ? 'bg-accent text-white shadow-md'
                    : 'bg-dark/10 text-dark hover:bg-dark/20'
                }`}
                title={item.label}
              >
                <IconComponent size={28} />
                {/* Tooltip */}
                <div className="absolute left-full ml-2 px-2 py-1 bg-dark text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap pointer-events-none font-medium">
                  {item.label}
                </div>
              </button>
            )
          })}
        </nav>

        {/* Logout Button at bottom */}
        <button className="w-14 h-14 flex items-center justify-center rounded-lg bg-dark/10 text-dark hover:bg-red-400 hover:text-white transition-all relative group flex-shrink-0">
          <LogOut size={28} />
          {/* Tooltip */}
          <div className="absolute left-full ml-2 px-2 py-1 bg-dark text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap pointer-events-none font-medium">
            Logout
          </div>
        </button>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-primary border-t border-gray-border z-50 safe-area-pb">
        <div className="flex justify-around items-center px-2 py-2">
          {menuItems.slice(0, 5).map((item) => {
            const IconComponent = item.icon
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-all ${
                  currentView === item.id
                    ? 'bg-accent text-white'
                    : 'text-dark'
                }`}
              >
                <IconComponent size={22} />
                <span className="text-[10px] mt-1 font-medium">{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}
