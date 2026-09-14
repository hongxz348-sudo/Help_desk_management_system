const Pagination = ({CurrentPage,PerPage,setCurrentPage,ApiData,PerPageChangeHandler}) => {
  return (
    <div className="px-6 py-2 border-t border-gray-400 flex items-center justify-between text-xs text-gray-400">
      <div className="flex gap-6 justify-center items-center">
        <span>
          Page {CurrentPage} of {ApiData?.last_page}
        </span>
        <select
          className="py-2 px-4 rounded shadow border cursor-pointer border-zinc-800"
          value={PerPage}
          onChange={PerPageChangeHandler}
        >
          <option value="" disabled>
            Select Per Page
          </option>
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="25">25</option>
          <option value="50">50</option>
        </select>
      </div>
      <div className="flex gap-2">
        <button
          className="px-3 py-1.5 border border-gray-100 rounded-md hover:bg-gray-50 text-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={CurrentPage === 1}
        >
          Previous
        </button>
        <button
          className="px-3 py-1.5 border border-gray-100 rounded-md hover:bg-gray-50 text-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={CurrentPage === ApiData?.last_page}
        >
          Next
        </button>
      </div>
    </div>
  )
};

export default Pagination;