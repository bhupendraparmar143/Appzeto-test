import { useState } from "react";

const CommentBox = ({ onAdd }) => {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (!text.trim()) return;

    onAdd(text);

    setText("");
  };

  return (
    <div>
      <textarea
        rows="4"
        value={text}
        onChange={(e) =>
          setText(e.target.value)
        }
        placeholder="Write comment..."
      />

      <button onClick={handleSubmit}>
        Add Comment
      </button>
    </div>
  );
};

export default CommentBox;