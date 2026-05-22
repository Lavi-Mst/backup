const Unauthorized = () => {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4">
      <div className="text-center max-w-md w-full">
        {/* Code */}
        <h1 className="text-6xl font-bold text-red-500">403</h1>

        {/* Title */}
        <h2 className="mt-4 text-2xl font-semibold text-gray-800">Access Denied</h2>

        {/* Description */}
        <p className="mt-2 text-gray-500">You don’t have permission to view this page.</p>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-center gap-3">
          {/* <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 rounded-lg border text-gray-700 hover:bg-gray-100 transition"
          >
            Go Back
          </button>

          <button
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
          >
            Go to Dashboard
          </button> */}
        </div>
      </div>
    </div>
  )
}

export default Unauthorized
