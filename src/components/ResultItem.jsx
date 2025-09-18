import { AiOutlinePaperClip } from "react-icons/ai";
import { highlightText } from "../helpers/helper.jsx";
import Avatar from "./Avatar";
import { FiFolder, FiPlay } from "react-icons/fi";

function ResultItem({ item, query }) {
  if (item.type === "person") {
    return (
      <div className="flex items-start gap-3 py-4 border-b last:border-b-0 border-gray-100">
        <Avatar name={item.name} src={item.avatar} online={item.online} />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-gray-900">{highlightText(item.name, query)}</div>
            <div className="text-xs text-gray-400">{item.status}</div>
          </div>
          <div className="text-xs text-gray-500 mt-1">{item.meta}</div>
        </div>
      </div>
    );
  }

  // file / folder
  return (
    <div className="flex items-start gap-3 py-4 border-b last:border-b-0 border-gray-100">
      <div className="w-10 h-10 flex items-center justify-center rounded bg-gray-50 text-gray-700 text-lg">
        {item.kind === "folder" ? <FiFolder /> : item.kind === "video" ? <FiPlay /> : <AiOutlinePaperClip />}
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <div className="text-sm font-medium text-gray-900">{highlightText(item.name, query)}</div>
          <div className="text-xs text-gray-400">{item.badge}</div>
        </div>
        <div className="text-xs text-gray-500 mt-1">{item.meta}</div>
      </div>
    </div>
  );
}

export default ResultItem;