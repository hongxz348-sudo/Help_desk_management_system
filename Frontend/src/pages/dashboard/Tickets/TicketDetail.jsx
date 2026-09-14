import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  User,
  Tag,
  AlertCircle,
  Paperclip,
  Download,
} from "lucide-react";
import api from "../../../services/api";
import handleDownload from "../../../utils/DownloadFile";
import Loading from "../../../Components/Ui/LoadingAnimation";
import CommentSection from "../../../Components/Comments/CommentSection";
import { FaFolder, FaImage } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import useAttachment from "../../../hook/useAttachment";
import ToastDelete from "../../../utils/ToastDelete";
const TicketDetail = () => {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const {deleteAttachment} = useAttachment();

  useEffect(() => {
    async function fetchTicketDetail() {
      try {
        const res = await api.get(`/tickets/detail/${id}`);
        setTicket(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchTicketDetail();
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (!ticket) {
    return (
      <div className="flex justify-center items-center h-screen w-screen bg-gray-50 text-gray-500">
        Ticket not found.
      </div>
    );
  }

  const getPriorityClass = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-50 text-red-700 border-red-100";
      case "Medium":
        return "bg-amber-50 text-amber-700 border-amber-100";
      default:
        return "bg-blue-50 text-blue-700 border-blue-100";
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Closed":
        return "bg-gray-100 text-gray-800";
      case "InProgress":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-green-100 text-green-800";
    }
  };

  const deleteFileHandler = async (file_id) => {
    const isDelete = await ToastDelete();
    if(!isDelete) return;
    await deleteAttachment(file_id);
    setTicket((prevTickets)=>{
      return{
        ...prevTickets,
        attachment:prevTickets.attachment.filter((file)=>file.id!==file_id)
      };
    });
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col overflow-x-hidden">
      <div className="w-full bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm shrink-0">
        <div className="flex items-center gap-4">
          <Link
            to="/dashboard/ticket"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-lg font-semibold text-gray-900 tracking-tight">
                {ticket.Title || ticket.title}
              </h1>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusClass(ticket.Status || ticket.status)}`}
              >
                {ticket.Status || ticket.status}
              </span>
            </div>
            <p className="text-xs text-gray-400">Ticket ID: #{id}</p>
          </div>
        </div>
        <Link
          to={`/dashboard/ticket/update/${id}`}
          className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white font-medium text-xs rounded-lg transition-colors shadow-sm"
        >
          Edit Ticket
        </Link>
      </div>

      <div className="w-full bg-white border-b border-gray-300 px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab("overview")}
            className={`flex cursor-pointer items-center gap-2 py-4 px-4 text-xs font-medium border-b-2 transition-all ${activeTab === "overview" ? "border-gray-900 text-gray-900 font-semibold" : "border-transparent text-gray-500 hover:text-gray-900"}`}
          >
            <AlertCircle className="w-4 h-4" /> Overview
          </button>
          <button
            onClick={() => setActiveTab("attachments")}
            className={`flex items-center gap-2 py-4 cursor-pointer px-4 text-xs font-medium border-b-2 transition-all ${activeTab === "attachments" ? "border-gray-900 text-gray-900 font-semibold" : "border-transparent text-gray-500 hover:text-gray-900"}`}
          >
            <Paperclip className="w-4 h-4" /> Attachments{" "}({ticket?.attachment?.length})
            {ticket.attachments && (
              <span className="bg-gray-100 text-gray-700 text-[10px] px-2 py-0.5 rounded-full font-bold border border-gray-200">
                {ticket.attachments.length}
              </span>
            )}
          </button>
        </div>

        <div className="flex items-center gap-4">
          <span
            className={`px-2.5 py-0.5 rounded-md text-xs font-medium border ${getPriorityClass(ticket.Priority || ticket.priority)}`}
          >
            {ticket.Priority || ticket.priority} Priority
          </span>
        </div>
      </div>

      <div className="flex-1 p-2 grid grid-cols-1 lg:grid-cols-4 gap-2 items-start">
        <div className="lg:col-span-3 bg-white rounded-xl border border-gray-300 shadow-sm p-6 min-h-[calc(100vh-200px)]">
          {activeTab === "overview" && (
            <div>
              <div className="space-y-2">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">
                  Detailed Description
                </span>
                <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed bg-gray-200 py-5 px-3 rounded border border-gray-100">
                  {ticket.Description || "No description provided."}
                </p>
              </div>
              <CommentSection />
            </div>
          )}

          {activeTab === "attachments" && (
            <div className="space-y-2">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-6">
                Attached Files
              </span>
              {ticket.attachment && ticket?.attachment?.length > 0 ? (
                ticket.attachment.map((files) => (
                  <div
                    key={files.id}
                    className="group flex items-center justify-between h-12 w-full px-3 rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex items-center justify-center w-8 h-8 rounded-md bg-gray-50 text-gray-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                        {files?.FileType?.includes("image") ? (
                          <FaImage className="text-lg" />
                        ) : (
                          <FaFolder className="text-lg" />
                        )}
                      </div>
                      <span className="text-sm font-medium text-gray-700 truncate max-w-45 sm:max-w-60">
                        {files?.FileName}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleDownload(files.FilePath)}
                        className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all cursor-pointer"
                        title="Download"
                      >
                        <Download className="w-4 h-4" />
                      </button>

                      <a
                        href={`http://localhost:8000/storage/${files.FilePath}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-all cursor-pointer"
                      >
                        View
                      </a>

                      <button
                        onClick={() => deleteFileHandler(files?.id)}
                        className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                        title="Delete"
                      >
                        <MdDelete className="text-lg" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-sm text-gray-400 border border-dashed border-gray-200 rounded-xl bg-gray-50/30">
                  No attachments available for this ticket.
                </div>
              )}
            </div>
          )}
        </div>

        <div className="bg-white w-56 rounded-xl border border-gray-300 shadow-lg p-6 space-y-5 ">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider pb-2 border-b border-gray-100">
            Metadata Reference
          </h2>

          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <Tag className="w-3.5 h-3.5 text-gray-400" /> Category
              </span>
              <p className="text-sm font-semibold text-gray-800 pl-5">
                {ticket.category?.name || "Technical"}
              </p>
            </div>

            <div>
              <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <User className="w-3.5 h-3.5 text-gray-400" /> Assigned Staff
              </span>
              <p className="text-sm font-semibold text-gray-800 pl-5">
                {ticket.assigned_staff?.name || "Unassigned"}
              </p>
            </div>
            <div>
              <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <Calendar className="w-3.5 h-3.5 text-gray-400" /> Created Date
              </span>
              <p className="text-sm font-semibold text-gray-800 pl-5">
                {ticket.created_at
                  ? new Date(ticket.created_at).toLocaleDateString()
                  : "N/A"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetail;
