import {
  FiMail,
  FiTrash2,
} from "react-icons/fi";

const MemberCard = ({
  member,
  removable,
  onRemove,
}) => {
  return (
    <div
      className="
        flex
        items-center
        justify-between
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-4
      "
    >
      <div>
        <h3
          className="
            font-semibold
            text-slate-800
          "
        >
          {member.name}
        </h3>

        <div
          className="
            mt-1
            flex
            items-center
            gap-2
            text-sm
            text-slate-500
          "
        >
          <FiMail />

          {member.email}
        </div>
      </div>

      {removable && (
        <button
          onClick={() =>
            onRemove(member.id)
          }
          className="
            rounded-lg
            p-2
            text-red-500
            hover:bg-red-50
          "
        >
          <FiTrash2 />
        </button>
      )}
    </div>
  );
};

export default MemberCard;