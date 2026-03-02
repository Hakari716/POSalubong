import { Search } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-primary border-b border-gray-border">
      <div className="px-4 md:px-8 py-3">
        {/* Top row with title and search */}
        <div className="flex justify-between items-center gap-3 md:gap-6">
          <h1 className="text-base md:text-lg font-bold text-dark whitespace-nowrap">POSalubong</h1>
          <div className="flex-1 max-w-md relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-3 md:px-4 py-2 pl-9 md:pl-10 rounded-lg bg-secondary text-dark placeholder-dark/50 focus:outline-none focus:ring-2 focus:ring-accent border border-gray-border text-xs md:text-sm"
            />
            <Search size={16} className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 text-dark/60 pointer-events-none md:w-[18px] md:h-[18px]" />
          </div>
        </div>
      </div>
    </header>
  )
}
