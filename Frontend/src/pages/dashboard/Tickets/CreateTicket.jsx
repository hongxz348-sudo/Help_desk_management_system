import { Link } from "react-router-dom";
import { useRef, useState } from "react";
import { useCategories } from "../../../hook/useCategories";
import { useTickets} from "../../../hook/useTickets";
import useUser from "../../../hook/useUser";
import { FaFolder, FaImage } from "react-icons/fa";
import { ImCross } from "react-icons/im";
const CreateTicketForm = () => {

  const { userData } = useUser();
  const { categories } = useCategories();
  const { CreateTicket,Loading } = useTickets();

  const ImageRef = useRef(null);
  const [PreviewFiles, setPreviewFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    category_id: "",
    priority: "Medium",
    assigned_to: 1,
    description: "",
    status: "Open",
    attachment_file: []
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const dataToSend = new FormData();
    dataToSend.append("title", formData.title);
    dataToSend.append("category_id", formData.category_id);
    dataToSend.append("priority", formData.priority);
    dataToSend.append("assigned_to", formData.assigned_to);
    dataToSend.append("description", formData.description);
    dataToSend.append("status", formData.status);

    if (selectedFile) {
      selectedFile.forEach((file) => {
        dataToSend.append("attachment_file[]", file);
      });
    }
    await CreateTicket(dataToSend);
  };


  const ImageHandler = () => {
    ImageRef.current.click();
  };

  const FileChangeHandler = (e) => {
    const files = Array.from(e.target.files);
    setPreviewFiles((prev)=>{
      const newFiles = files.filter((newfile)=>
        !prev.some((oldFile)=>
          oldFile.name===newfile.name
        ))

        const updatedFiles = [...prev, ...newFiles];
        setSelectedFile(updatedFiles);
        return updatedFiles;

    });

  };

  const cancelImageHandler = (file_name)=>{
    setPreviewFiles(prev=>prev.filter(file=>file.name!==file_name));
  }
  return (
    <div className="max-w-3xl space-y-2 p-4 ">
      <div>
        <nav className="flex items-center gap-2 text-xs text-gray-400 mb-2">
          <Link to="/dashboard/ticket" className="hover:text-gray-900 transition-colors">
            Tickets
          </Link>
          <span>/</span>
          <span className="text-gray-900">Create Ticket</span>
        </nav>
        <h1 className="text-xl font-semibold tracking-tight text-gray-900">
          Create New Ticket
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
              Ticket Subject *
            </label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter the problem here"
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-gray-400 focus:bg-white transition-all duration-200"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

            <div>
              <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                Category
              </label>
              <select
                value={formData.category_id}
                name="category_id"
                onChange={handleChange}
                required
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-gray-400 focus:bg-white transition-all duration-200"
              >
                <option value="">Choose Category</option>
                {categories &&
                  categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                Priority Level
              </label>
              <select
                value={formData.priority}
                name="priority"
                onChange={handleChange}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-gray-400 focus:bg-white transition-all duration-200"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                Status
              </label>
              <select
                value={formData.status}
                name="status"
                onChange={handleChange}
                className={` w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-gray-400 focus:bg-white transition-all duration-200`}
              >
                <option value="Open">Open</option>
                <option value="InProgress">In-progress</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                  Assign Staff
                </label>
                <select
                  value={formData.assigned_to}
                  name="assigned_to"
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-gray-400 focus:bg-white transition-all duration-200"
                >
                  <option value="" disabled>Please Select</option>
                  {userData &&
                    userData?.data?.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                </select>
              </div>
          </div>

          <div className="w-full grid grid-cols-2 gap-4">
            <div>
                <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                  Attachment File *
                </label>
                <div
                  onClick={ImageHandler}
                  className="border-2 border-gray-600  rounded flex justify-center items-center border-dashed min-h-25 max-h-46 cursor-pointer hover:border-blue-600 transition-colors relative overflow-hidden"
                >
                <h1 className="text-zinc-600">Select Files</h1>
                  <input
                    type="file"
                    name="attachment_file"
                    className="hidden"
                    ref={ImageRef}
                    onChange={FileChangeHandler}
                    accept="*"
                    multiple
                  />
                </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                Preview Files Upload
              </label>
              <div className="max-h-50 min-h-25 p-2 bg-gray-100 shadow rounded space-y-1.5 overflow-y-auto ">
                {PreviewFiles.length>0?(

                  PreviewFiles.map((files,index)=>(
                    <div key={index} className="bg-gray-300 flex justify-between items-center px-2  h-10 w-full rounded-sm">
                      <h1 className="text-gray-900 flex gap-2 justify-center items-center  ">
                        {files.type.includes("image")?<FaImage className="text-lg"/>:<FaFolder className="text-lg" />}
                        <span className="text-[17px] w-55 line-clamp-1">
                          {files.name}
                        </span>
                      </h1>
                      <button
                        onClick={()=>cancelImageHandler(files.name)}
                        className="text-[14px] cursor-pointer text-red-600  hover:text-red-700 transition-colors">
                        <ImCross  />
                      </button>
                    </div>
                  ))
                ):(
                  <h1 className="text-zinc-500 min-h-21 text- flex justify-center items-center">No File Selected</h1>
                )}

              </div>
            </div>

          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
              Detailed Description
            </label>
            <textarea
              id="description"
              name="description"
              rows="6"
              value={formData.description}
              onChange={handleChange}
              placeholder="State clear steps to replicate error logs..."
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-gray-400 focus:bg-white transition-all duration-200 resize-none"
            />
          </div>
        </div>

        <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-end gap-3">
          <Link to="/dashboard/ticket" className="px-4 py-2 text-xs font-medium text-gray-500 hover:text-gray-900 rounded-lg transition-colors duration-150">
            Discard Changes
          </Link>
          <button type="submit" className="px-4 cursor-pointer py-2 bg-gray-900 hover:bg-gray-800 text-white font-medium text-xs rounded-lg transition-colors duration-150 shadow-sm">
            {Loading?"Creating Ticket...":"Create Ticket"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTicketForm;