import { useParams } from "react-router-dom";
import useComment from "../../hook/useCommnet";
import { useState } from "react";
import RepliesComment from "./MainComments";

const CommentSection = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    body: "",
    ticket_id: id,
  });
  const { CreateComment, CommentData ,updateComment ,deleteComment} = useComment();
  const handlerChange = (e) => {
    const { name, value } = e.target;
    setFormData((PrvData) => ({ ...PrvData, [name]: value }));
  };

  const CreateHandler = async (e) => {
    e.preventDefault();
    await CreateComment(formData);
    setFormData({
      ...formData,
      body:""
    });
  };
  return (
    <div className="max-w-2xl mx-auto p-4 bg-white rounded-xl border border-gray-100  shadow-sm mt-4">
      <h3 className="text-base font-semibold text-gray-900 mb-4">
        Discussion ({CommentData.length || 0})
      </h3>
      <form className="mb-6" onSubmit={CreateHandler}>
        <div className="w-full mb-4 border border-gray-200 rounded-lg bg-gray-50">
          <div className="px-4 py-2 bg-white rounded-t-lg">
            <label htmlFor="comment" className="sr-only">
              Your comment
            </label>
            <textarea
              id="comment"
              name="body"
              value={formData.body}
              onChange={handlerChange}
              rows="3"
              className="w-full px-0 text-sm text-gray-900 resize-none bg-white border-0 focus:ring-0 focus:outline-none placeholder-gray-400"
              placeholder="Write a comment or ask a question..."
              required
            ></textarea>
          </div>
          <div className="flex items-center justify-between px-3 py-2 border-t border-gray-200">
            <button
              type="submit"
              className="inline-flex items-center py-1.5 px-4 text-xs font-medium text-center text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Post Comment
            </button>
          </div>
        </div>
      </form>
      <RepliesComment CommentData={CommentData} onCreateReply={CreateComment} onUpdateComment={updateComment} onDeleteComment={deleteComment} />
    </div>
  );
};

export default CommentSection;
