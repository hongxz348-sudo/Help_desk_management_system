import { formatDistanceToNow } from "date-fns";
import { getName } from "../../utils/Auth";

const CommentItem = ({
  comment,
  CommentData,
  activeReplyId,
  setActiveReplyId,
  RepliesText,
  setRepliesText,
  onReplySubmit,

  activeUpdateId,
  setActiveUpdateId,
  handleEditClick,
  updateCommentHandler,
  EditText,
  setEditText,
  
  deleteCommentHandler

}) => {
  const isReplyMe = getName() === comment?.user?.name;
  const currentReplies = CommentData
    ? CommentData.filter((c) => c.parent_id === comment.id)
    : [];

  return (
    <div className="space-y-2 mt-3">
      <div className="flex gap-2 text-sm">
        <div
          className={`h-7 w-7 rounded-full ${
            isReplyMe ? "bg-purple-600 text-white" : "bg-blue-600 text-white"
          } flex items-center justify-center text-xs font-semibold shrink-0 shadow-sm`}
        >
          {comment?.user?.name ? comment.user.name.slice(0, 1) : "?"}
        </div>

        <div
          className={`flex-1 border ${isReplyMe ? "bg-gray-50 border-blue-300" : "bg-gray-200 border-gray-400"} rounded-lg p-4 shadow-sm`}
        >
          <div className="flex items-center justify-between mb-1">
            <div className="flex gap-1 justify-center items-center">
              <span className="font-semibold text-gray-900 text-[14px]">
                {comment?.user?.name}
              </span>
              {isReplyMe && (
                <span className="bg-white text-blue-600 text-[12px] font-medium px-2 py-0.5 rounded-full border border-blue-100">
                  You
                </span>
              )}
            </div>
            <span className="text-xs text-gray-400">
              {comment?.created_at &&
              !isNaN(new Date(comment.created_at).getTime())
                ? formatDistanceToNow(new Date(comment.created_at), {
                    addSuffix: true,
                  })
                : "Just now"}
            </span>
          </div>
          <p className="text-gray-700 leading-relaxed text-[13.5px]">
            {comment?.body}
          </p>

          <div className={`${isReplyMe ? "hidden" : "block"} mt-2`}>
            <button
              onClick={() => setActiveReplyId(comment.id)}
              className="text-xs font-semibold text-gray-500 hover:text-blue-600 transition-colors flex items-center gap-1"
            >
              Reply
            </button>
          </div>

          {activeReplyId === comment.id && (
            <div className="mt-2">
              <input
                value={RepliesText}
                onChange={(e) => setRepliesText(e.target.value)}
                className="border-b-2 border-gray-400 outline-0 px-1 py-1 bg-transparent"
                type="text"
                placeholder={`Reply to ${comment?.user?.name}...`}
              />
              <button
                onClick={() => onReplySubmit(comment.id)}
                className="ml-2 text-white py-0.5 px-2 text-xs rounded-xl cursor-pointer bg-zinc-600 hover:text-gray-300"
              >
                Reply
              </button>
              <button
                onClick={() => setActiveReplyId(null)}
                className="ml-2 text-xs text-zinc-600 hover:text-zinc-800"
              >
                Cancel
              </button>
            </div>
          )}

          {activeUpdateId === comment.id && (
            <div className="mt-2">
              <input
                value={EditText}
                onChange={(e) => setEditText(e.target.value)}
                className="border-b-2 border-blue-400 outline-0 px-1 py-1 bg-white w-full max-w-md"
                type="text"
                placeholder="Edit comment..."
              />
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => updateCommentHandler(comment.id)}
                  className="text-white py-1 px-3 rounded-xl cursor-pointer bg-blue-600 text-xs hover:bg-blue-500 disabled:opacity-50"
                >
                  Update
                </button>
                <button
                  onClick={() => {
                    setActiveUpdateId(null);
                    setEditText("");
                  }}
                  className="text-zinc-600 text-xs hover:text-zinc-800"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
          {isReplyMe && (
            <div className="flex justify-between mt-2">
              <button
                onClick={() => handleEditClick(comment)}
                className={`${activeUpdateId === comment.id ? "hidden" : "block"} text-[15px] text-blue-600 rounded-full cursor-pointer hover:text-blue-500 transition-colors`}
              >
                Edit
              </button>
              <button
                onClick={() => deleteCommentHandler(comment.id)}
                className={`${activeUpdateId === comment.id ? "hidden" : "block"} text-[15px] text-red-600 rounded-full cursor-pointer hover:text-red-500 transition-colors`}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {currentReplies.length > 0 && (
        <div className="pl-3 rounded-xl space-y-4 border-l-2 border-gray-300 ml-4.5">
          {currentReplies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              CommentData={CommentData}
              activeReplyId={activeReplyId}
              setActiveReplyId={setActiveReplyId}
              RepliesText={RepliesText}
              setRepliesText={setRepliesText}
              activeUpdateId={activeUpdateId}
              onReplySubmit={onReplySubmit}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentItem;
