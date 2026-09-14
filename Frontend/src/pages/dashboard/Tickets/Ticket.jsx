import { Link, useNavigate } from "react-router-dom";
import LoadingAnimate from "../../../Components/Ui/LoadingAnimation";
import { useTickets } from "../../../hook/useTickets";
import ToastDelete from "../../../utils/ToastDelete";
import api from "../../../services/api";
import { useContext, useEffect, useState } from "react";
import AuthContext from "../../../context/AuthContext";

const Ticket = () => {
  const navigate = useNavigate();
  const { Loading, CountStatus, deleteTicket } = useTickets();
  const [Filter, setFilter] = useState(null);
  const [Status, setStatus] = useState("");
  const [Active, setAtive] = useState("");
  const [CurrentPage, setCurrentPage] = useState(1);
  const [PerPage, setPerPage] = useState(5);

  const {hasPermission} = useContext(AuthContext);

  const updateHandler = (id) => {
    navigate(`/dashboard/ticket/update/${id}`);
  };
  const deleteHandler = async (id) => {
    const IsConfirm = await ToastDelete();
    if (!IsConfirm) return;
    await deleteTicket(id);
  };
  useEffect(() => {
    const StatusOpenHandler = async () => {
      try {
        const res = await api.get("/tickets/status/filter", {
          params: {
            Status: Status,
            page: CurrentPage,
            per_page: PerPage
          },
        });
        setFilter(res.data);
      } catch (error) {
        console.error("Error fetching open tickets:", error);
      }
    };
    StatusOpenHandler();

  }, [Status, CurrentPage, PerPage]);

  const FilterHandler = (Status) => {
    setStatus(Status);
    setAtive(Status);
    setCurrentPage(1);
  };
  const TikcetDetailHandler = (id) => {
    navigate(`/dashboard/ticket/detail/${id}`);
  };

  const PerPageChangeHandler=(e)=>{
    setPerPage(e.target.value);
    setCurrentPage(1);
  }
  return (
    <div className="space-y-4 p-4 min-h-screen over-flow-scroll">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-gray-900">
            List All Tickets
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Manage, prioritize, and assign customer requests.
          </p>
        </div>
        {hasPermission("create_ticket")&&(
          <Link to="/dashboard/ticket/create">
            <button className="inline-flex items-center justify-center bg-gray-900 hover:bg-gray-800 text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors shadow-sm self-start sm:self-center cursor-pointer">
              <svg
                className="w-3.5 h-3.5 mr-1.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
              Create Ticket
            </button>
          </Link>
        )}
      </div>

      <div className="flex border-b border-gray-100 text-xs font-medium">
        <button
          onClick={() => FilterHandler("")}
          className={`pb-2 px-4 ${Active === "" ? "border-b-2 border-gray-900 text-gray-900" : "text-gray-400 hover:text-gray-600 transition-colors"} cursor-pointer`}
        >
          All Tickets ({CountStatus.All})
        </button>
        <button
          onClick={() => FilterHandler("Open")}
          className={`pb-2 px-4 ${Active === "Open" ? "border-b-2 border-gray-900 text-gray-900" : "text-gray-400 hover:text-gray-600 transition-colors"} cursor-pointer`}
        >
          Open ({CountStatus.Open})
        </button>
        <button
          onClick={() => FilterHandler("InProgress")}
          className={`pb-2 px-4 ${Active === "InProgress" ? "border-b-2 border-gray-900 text-gray-900" : "text-gray-400 hover:text-gray-600 transition-colors"} cursor-pointer`}
        >
          In Progress ({CountStatus.InProgress})
        </button>
        <button
          onClick={() => FilterHandler("Closed")}
          className={`pb-2 px-4 ${Active === "Closed" ? "border-b-2 border-gray-900 text-gray-900" : "text-gray-400 hover:text-gray-600 transition-colors"} cursor-pointer`}
        >
          Closed ({CountStatus.Closed})
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 bg-zinc-500 text-white border-zinc-400">
                <th className="py-2 px-6 text-xs font-medium uppercase tracking-wider w-24">
                  ID
                </th>
                <th className="py-3 text-xs font-medium uppercase tracking-wider">
                  Ticket Details
                </th>
                <th className="py-3 px-8 text-xs font-medium uppercase tracking-wider w-32">
                  Priority
                </th>
                <th className="py-3 px-5 text-xs font-medium uppercase tracking-wider w-32">
                  Status
                </th>
                <th className="py-3 text-xs font-medium uppercase tracking-wider w-40">
                  Create BY
                </th>
                {(hasPermission("delete_ticket")||hasPermission("update_ticket"))&&(
                  <th
                    className="py-3 text-center text-xs font-medium uppercase tracking-wider w-40">
                    Action
                  </th>
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50 text-sm">
              {Filter?.data.length > 0 ? (
                Filter?.data.map((cat, index) => (
                  <tr
                    key={cat.id}
                    className=" transition-colors hover:bg-gray-300 border-b-2 border-zinc-400 cursor-pointer"
                  >
                    <td
                      className="px-6 py-2 font-medium  text-gray-900"
                      onClick={hasPermission("detail_ticket")?() => TikcetDetailHandler(cat.id):undefined}
                    >
                      {(Filter.current_page - 1) * Filter.per_page + index + 1}
                    </td>
                    <td
                      className="py-3 "
                      onClick={hasPermission("detail_ticket")?() => TikcetDetailHandler(cat.id):undefined}
                    >
                      <div className={`font-medium text-gray-800 ${hasPermission("detail_ticket")?'hover:underline':'cursor-default'}`}>
                        {cat.Title}
                      </div>
                      <div className="text-xs text-gray-400 line-clamp-1">
                        {cat.Description ? cat.Description : "N/A"}
                      </div>
                    </td>
                    <td
                      className="py-3 px-8"
                      onClick={hasPermission("detail_ticket")?() => TikcetDetailHandler(cat.id):undefined}
                    >
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          cat.Priority === "High"
                            ? "bg-red-50 text-red-600"
                            : cat.Priority === "Medium"
                              ? "bg-amber-50 text-amber-600"
                              : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {cat.Priority}
                      </span>
                    </td>
                    <td
                      className="py-3 px-5"
                      onClick={hasPermission("detail_ticket")?() => TikcetDetailHandler(cat.id):undefined}
                    >
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          cat.Status === "Open"
                            ? "bg-blue-50 text-blue-600"
                            : cat.Status === "In Progress"
                              ? "bg-purple-50 text-purple-600"
                              : "bg-green-50 text-green-600"
                        }`}
                      >
                        {cat.Status}
                      </span>
                    </td>

                    <td
                      className="py-3 px-3 text-gray-600"
                      onClick={hasPermission("detail_ticket")?() => TikcetDetailHandler(cat.id):undefined}
                    >
                      {cat.user?.name || "Unassigned"}
                    </td>

                    <td className="py-3 text-center space-x-3">

                      {hasPermission("update_ticket")&&(
                        <button
                          className="text-blue-600 hover:underline cursor-pointer hover:text-blue-500 transition"
                          onClick={() => updateHandler(cat.id)}
                        >
                          Update
                        </button>
                      )}

                      {hasPermission("delete_ticket")&& (
                        <button
                          className="text-red-600 hover:underline cursor-pointer hover:text-red-500 transition"
                          onClick={() => deleteHandler(cat.id)}
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-8 text-sm text-gray-400"
                  >
                    No tickets found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {Loading && (
          <div className="py-4 flex justify-center bg-gray-50/50">
            <LoadingAnimate />
          </div>
        )}

        {Filter && (
          <div className="">
            <div className="px-6 py-2 border-t border-gray-50 flex items-center justify-between text-xs text-gray-400">
              <div className="flex gap-6 justify-center items-center">
                <span>
                  Page {CurrentPage} of {Filter?.last_page}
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
                  disabled={CurrentPage === Filter?.last_page}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Ticket;
