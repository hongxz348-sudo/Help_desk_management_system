import { useTickets } from "../../hook/useTickets";
import LoadingAnimate from "../../Components/Ui/LoadingAnimation";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useEffect, useState } from "react";
import api from "../../services/api";

const Overview = () => {
  const { CountStatus, Loading } = useTickets();
  const [data, setData] = useState([]);
  const [Ticket, setTicket] = useState();
  //get for latest tickets
  useEffect(() => {
    async function getTicket() {
      try {
        const response = await api.get("/tickets");
        setTicket(response.data);
      } catch (err) {
        console.log(err);
        throw err;
      }
    }
    getTicket();
  }, []);

  //get for chat UI
  useEffect(() => {
    async function getChartData() {
      try {
        const res = await api.get("/categories/chartData");
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    }
    getChartData();
  }, []);

  const StatusBgColor = (StatusColor)=>{
    switch(StatusColor){
      case 'Open' : return `bg-blue-50 text-blue-700`;
      case 'InProgress' :return 'bg-green-50 text-green-700';
      case 'Closed' :return 'bg-purple-50 text-purple-700';
      default : 'bg-blue-50 text-blue-700';
    }
  }
  const COLORS = ["#0f172a", "#2563eb", "#16a34a", "#db2777", "#ea580c"];
  return (
    <>
      <main className="flex-1 p-2">
        <div className="bg-gray-200 p-6 rounded-lg mb-2">
          <h1 className="text-xl font-semibold tracking-tight text-gray-900">
            Dashboard Overview
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            This is a page that shown all the Tickets with analysis
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-2">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              Ticket Number
            </p>
            <p className="text-2xl font-semibold mt-2 tracking-tight">
              {CountStatus?.All || 0}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              Open
            </p>
            <p className="text-2xl font-semibold mt-2 tracking-tight">
              {CountStatus?.Open || 0}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              IN progress
            </p>
            <p className="text-2xl font-semibold mt-2 tracking-tight">
              {CountStatus?.InProgress || 0}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              Closed
            </p>
            <p className="text-2xl font-semibold mt-2 tracking-tight">
              {CountStatus?.Closed || 0}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 w-full gap-4 min-h-0 min-w-0">
          <div className="w-full bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
            <div className="mb-4 shrink-0">
              <h2 className="text-sm font-semibold text-gray-900">
                Tickets by Category
              </h2>
              <p className="text-xs text-gray-400">
                Total volume grouped by support
              </p>
            </div>

            <div className="  h-64 w-full ">
              <ResponsiveContainer width={500} height="100%">
                <BarChart
                  data={data}
                  margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#f3f4f6"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="category"
                    stroke="#9ca3af"
                    fontSize={11}
                    tickLine={false}
                    axisLine={true}
                  />
                  <YAxis
                    stroke="#9ca3af"
                    fontSize={11}
                    tickLine={false}
                    axisLine={true}
                    allowDecimals={false}
                  />
                  <Tooltip
                    cursor={{ fill: "#f9fafb" }}
                    contentStyle={{
                      background: "#ffffff",
                      borderRadius: "8px",
                      border: "1px solid #e5e7eb",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="count" radius={[4, 4]} barSize={55}>
                    {data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="mb-2">
              <h2 className="text-base font-semibold text-gray-900">
                Latest Tickets Table
              </h2>
            </div>

            <div className="overflow-x-auto rounded-lg ">
              <table className="w-full text-left border-collapse bg-white text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-400 text-xs font-semibold uppercase tracking-wider text-gray-600">
                    <th className=" py-3 w-16">No</th>
                    <th className=" py-3">Title</th>
                    <th className="pl-14 py-3 w-32">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {Ticket && Ticket?.length > 0 ? (
                    Ticket.map((t,index) => (
                      <tr
                        key={t.id}
                        className="hover:bg-gray-50 border-b border-gray-400  transition-colors">
                        <td className="pl-2  py-2 font-medium text-gray-900">
                          {index+1}
                        </td>
                        <td className="py-2">
                          <div className="font-medium text-gray-800">
                            {t?.Title}
                          </div>
                          <div className="text-xs text-gray-400 line-clamp-1">
                            {t?.Description}
                          </div>
                        </td>
                        <td className="pl-14 py-3.5">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${StatusBgColor(t.Status)}`}
                          >
                            {t?.Status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={3} className="py-10 text-center text-gray-400">
                        No latest tickets available.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {Loading && <LoadingAnimate />}
      </main>
    </>
  );
};

export default Overview;
