interface HeaderProps {
  title: string
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold text-gray-900">{title}</h1>

      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600">Test Candidate</span>
        <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center">
          <span className="text-sm font-medium text-white">TC</span>
        </div>
      </div>
    </header>
  )
}
