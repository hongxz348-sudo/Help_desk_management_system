import { formatDistanceToNow } from "date-fns";
import { getName } from "../../utils/Auth";
import { useState } from "react";
import { useParams } from "react-router-dom";
import CommentItem from "./RepliesCommnet";
const RepliesComment = ({ CommentData, onCreateReply,onUpdateComment ,onDeleteComment}) => {
  const { id: ticket_id } = useParams();
  const [activeReplyId, setActiveReplyId] = useState(null);
  const [RepliesText, setRepliesText] = useState("");

  const [activeUpdateId, setActiveUpdateId] = useState(null);
  const [EditText, setEditText] = useState("");

  // create comments when reply
  const RepliesCommentHandler = async (id) => {
    if (RepliesText.trim().length === 0) return alert("The Input field must be filled");
    await onCreateReply({ ticket_id, body: RepliesText, parent_id: id });
    setRepliesText("");
    setActiveReplyId(null);
  };

  const handleEditClick = async (comment) => {
    setActiveUpdateId(comment.id);
    setEditText(comment.body);
  };

  const deleteCommentHandler =  async(id) => {
    await onDeleteComment(id);
  };

  const UpdateCommentHandler = async (id) => {
    setActiveUpdateId(null);
    await onUpdateComment(id,{body:EditText});
    setEditText("");
  };

  return (
    <div>
      <div className="space-y-4">
        <div className="space-y-6">
          {CommentData && CommentData.length > 0 &&
            CommentData.filter((Comments) => !Comments.parent_id).map((C) => {
              const CurrentUser = getName() === C?.user?.name;
              const Replies = CommentData.filter((comment) => comment.parent_id === C.id);
              return (
                <div
                  key={C.id}
                  className="max-w-2xl mx-auto space-y-4 p-4 bg-white rounded-xl shadow-sm"
                >
                  <div className="flex gap-3 text-sm">
                    <div
                      className={`h-9 w-9 rounded-full ${
                        CurrentUser ? "bg-purple-600 text-white" : "bg-blue-600 text-white"
                      } flex items-center justify-center text-sm font-semibold shrink-0 shadow-sm`}
                    >
                      {C?.user?.name ? C.user.name.slice(0, 1) : "?"}
                    </div>
                    <div
                      className={`flex-1 border ${
                        CurrentUser ? "bg-gray-50 border-blue-300" : "bg-gray-200 border-gray-400"
                      } rounded-lg p-4 shadow-sm`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-gray-900 text-[15px]">
                            {C?.user?.name}
                          </span>
                          {CurrentUser && (
                            <span className="bg-white text-blue-600 text-[12px] font-medium px-2 py-0.5 rounded-full border border-blue-100">
                              You
                            </span>
                          )}
                        </div>
                        <div className="flex flex-col h-full">
                          <span className="text-xs text-gray-400">
                            {C?.created_at && !isNaN(new Date(C.created_at).getTime())
                              ? formatDistanceToNow(new Date(C.created_at), { addSuffix: true })
                              : "Just now"}
                          </span>

                        </div>
                      </div>

                      {activeUpdateId !== C.id && (
                        <p className="text-gray-700 leading-relaxed text-[14px]">
                          {C?.body}
                        </p>
                      )}

                      {!CurrentUser && (
                        <div className={`${activeReplyId === C.id ? "hidden" : "block"} mt-3 flex items-center gap-4`}>
                          <button
                            onClick={() => setActiveReplyId(C.id)}
                            className="text-xs font-semibold text-gray-500 hover:text-blue-600 transition-colors flex items-center gap-1"
                          >
                            Reply
                          </button>
                        </div>
                      )}

                      {activeReplyId === C.id && (
                        <div className="mt-2">
                          <input
                            value={RepliesText}
                            onChange={(e) => setRepliesText(e.target.value)}
                            className="border-b-2 border-gray-400 outline-0 px-1 py-1 "
                            type="text"
                            placeholder="Write a reply..."
                          />
                          <button
                            onClick={() => RepliesCommentHandler(C.id)}
                            className="ml-2 text-white py-1 px-2 rounded-xl cursor-pointer bg-zinc-600 hover:text-gray-300"
                          >
                            Reply
                          </button>
                          <button
                            onClick={() => setActiveReplyId(null)}
                            className="ml-2 text-zinc-600 hover:text-zinc-800"
                          >
                            Cancel
                          </button>
                        </div>
                      )}


                      {activeUpdateId === C.id && (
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
                              onClick={() => UpdateCommentHandler(C.id)}

                              className="text-white py-1 px-3 rounded-xl cursor-pointer bg-blue-600 text-xs hover:bg-blue-500 disabled:opacity-50"
                            >
                              Update
                            </button>
                            <button
                              onClick={() => { setActiveUpdateId(null); setEditText(""); }}
                              className="text-zinc-600 text-xs hover:text-zinc-800"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}

                      {CurrentUser && (
                        <div className="flex justify-between mt-2">
                          <button
                            onClick={() => handleEditClick(C)}
                            className={`${activeUpdateId === C.id ? "hidden" : "block"} text-[15px] text-blue-600 rounded-full cursor-pointer hover:text-blue-500 transition-colors`}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteCommentHandler(C.id)}
                            className={`${activeUpdateId === C.id ? "hidden" : "block"} text-[15px] text-red-600 rounded-full cursor-pointer hover:text-red-500 transition-colors`}
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {Replies.length > 0 && (
                    <div className="pl-3 rounded-xl border-l-2 border-gray-300 ml-4.5 space-y-4 mt-2">
                      {Replies.map((reply) => (
                        <CommentItem
                          key={reply.id}
                          comment={reply}
                          CommentData={CommentData}
                          activeReplyId={activeReplyId}
                          setActiveReplyId={setActiveReplyId}
                          RepliesText={RepliesText}
                          setRepliesText={setRepliesText}
                          onReplySubmit={RepliesCommentHandler}

                          activeUpdateId={activeUpdateId}
                          setActiveUpdateId={setActiveUpdateId}
                          setEditText={setEditText}
                          handleEditClick={handleEditClick}
                          updateCommentHandler={UpdateCommentHandler}
                          EditText={EditText}

                          deleteCommentHandler={deleteCommentHandler}

                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default RepliesComment;