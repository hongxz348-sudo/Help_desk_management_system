import { useContext, useState } from "react";
import { useCategories } from "../../../hook/useCategories";
import Loading from "../../../Components/Ui/LoadingAnimation";
import ToastDelete from "../../../utils/ToastDelete";
import AuthContext from "../../../context/AuthContext";

const CategoriesPage = () => {
  const {hasPermission} = useContext(AuthContext);

  const [categoryInput, setCategoryInput] = useState("");
  const [isInput, setIsInput] = useState(false);
  const [isUpdate, setIsUpdate] = useState(!hasPermission("create_category"));
  const [updateId, setUpdateId] = useState(null);
  const {
    categories,
    loading,
    createCategory,
    updateCategory,
    deleteCategory,
  } = useCategories();



  //Create Section
  const createHandler = async () => {
        if (!categoryInput.trim()) {
          return setIsInput(true);
        }
        setIsInput(false);

        await createCategory({ name: categoryInput });
        setCategoryInput("");
  };


  //Update Section
  const SelectInputHandler = (id) => {
    setIsUpdate(true);
    const CategoryId = categories.find((cat) => cat.id === id);
    setCategoryInput(CategoryId.name);
    setUpdateId(id);
  };
  const updateHandler = async () => {
    if (!categoryInput.trim()) {
      return setIsInput(true);
    }
    setIsInput(false);
    await updateCategory(updateId, { name: categoryInput });
    setCategoryInput("");
  };
  const cancelUpdateHandler = () => {
    setIsUpdate(false);
    setCategoryInput("");
  };

  //Delete Secition
  const ComfirmDeleteHandler = async (id) => {
    const isDelete = await ToastDelete();
    if(!isDelete) return;
    await deleteCategory(id);
  };
  return (
    <div className="flex-1 overflow-y-auto p-8 bg-gray-50 min-h-screen">
      <div className="mb-4 bg-gray-200 py-8 px-4 rounded-lg">
        <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage and organize your support ticket categories.
        </p>
      </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {(hasPermission("create_category")||hasPermission("update_category"))&&(
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm h-fit">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">
              {!isUpdate ? "Create New Category" : "Update Category"}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Category Name
                </label>
                <input
                  type="text"
                  value={categoryInput}
                  placeholder="e.g., Software, Hardware"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-gray-400 focus:bg-white transition-all"
                  onChange={(e) => setCategoryInput(e.target.value)}
                />
                {isInput && (
                  <div class="flex items-center gap-1.5 animate-fade-in">
                    <small class="text-sm font-medium text-red-600 dark:text-red-400">
                      The field is required
                    </small>
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <button
                  onClick={!isUpdate ? createHandler : updateHandler}
                  className="w-full cursor-pointer py-3 bg-gray-900 hover:bg-black text-white font-medium text-sm rounded-xl transition-all shadow-sm"
                >
                  {!isUpdate ? "Save Category" : "Update Category"}
                </button>

                {(isUpdate &&hasPermission("create_category")) && (
                  <button
                    onClick={cancelUpdateHandler}
                    className="w-full cursor-pointer py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium text-xs rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>
        )}


          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 max-h-96 shadow-sm overflow-y-auto">
            <div className="px-6 py-5 border-b border-gray-100 sticky top-0 bg-white z-10 flex justify-between items-center">
              <h2 className="font-semibold text-gray-800">
                Categories List {" "}
                <span className="text-sm text-gray-500 font-normal">
                  ({categories ? categories.length : 0})
                </span>
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100">
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wide w-16">
                      No
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wide">
                      Category name
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wide">
                      Created At
                    </th>
                    {(hasPermission("update_category")||hasPermission("delete_category"))&&(
                      <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wide text-center w-40">
                        Actions
                      </th>
                    )}
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {categories && categories.length > 0
                    ? categories.map((cat, index) => (
                        <tr
                          className="hover:bg-gray-50/80 transition-colors"
                          key={cat.id}
                        >
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {index + 1}
                          </td>
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">
                            {cat.name}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {cat.created_at
                              ? new Date(cat.created_at).toLocaleDateString()
                              : "N/A"}
                          </td>

                          <td className="px-6 py-4 text-center space-x-4">
                          {hasPermission("update_category")&&(
                            <button
                              className="text-xs cursor-pointer text-blue-600 hover:underline font-medium"
                              onClick={() => SelectInputHandler(cat.id)}
                            >
                              Update
                            </button>
                          )}
                          {hasPermission("delete_category")&&(
                            <button
                              className="text-xs cursor-pointer text-red-600 hover:underline font-medium"
                              onClick={() => ComfirmDeleteHandler(cat.id)}
                            >
                              Delete
                            </button>
                          )}
                          </td>
                        </tr>
                      ))
                    : !loading && (
                        <tr>
                          <td
                            colSpan="4"
                            className="text-center py-8 text-sm text-gray-400"
                          >
                            No categories found.
                          </td>
                        </tr>
                      )}
                </tbody>
              </table>
            </div>
            {loading && <Loading />}
          </div>
        </div>

    </div>
  );
};

export default CategoriesPage;
