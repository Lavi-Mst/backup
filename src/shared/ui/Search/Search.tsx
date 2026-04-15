import { useState } from 'react'
import { X, Search as SearchIcon } from 'lucide-react'

const Search = () => {
  const [query, setQuery] = useState('')

  const handleClear = () => {
    setQuery('')
  }

  return (
    <div className="relative w-72">
      <SearchIcon
        size={18}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />

      {/* Input */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search"
        className="w-full border rounded-lg p-3 pl-9 focus:outline-none focus:ring-2 focus:ring-primary"
      />

      {/* Clear button */}
      {query && (
        <button
          onClick={handleClear}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
        >
          <X size={18} />
        </button>
      )}
    </div>
  )
}

export default Search
