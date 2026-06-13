import "./MessageBubble.css";

const MessageBubble = ({
  own,
  text,
  senderName,
  isGroupChat,
}) => {

  return (
    <div
      className={
        own
          ? "message own"
          : "message"
      }
    >

      {
        isGroupChat && !own && (
          <p className="sender-name">
            {senderName}
          </p>
        )
      }

      <p>{text}</p>

    </div>
  );
};

export default MessageBubble;