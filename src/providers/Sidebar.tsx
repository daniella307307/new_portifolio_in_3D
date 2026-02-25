import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFile, faGear, faHome, faIdBadge, faUser } from "@fortawesome/free-solid-svg-icons";

function Sidebar() {
  return (
    <div className="min-h-screen bg-[#561C24] w-64 p-4 text-white">
      <ul className="space-y-8 p-6">
        <li className="flex  gap-3">
          <FontAwesomeIcon icon={faHome} />
          Home
        </li>
        <li>
            <FontAwesomeIcon icon={faFile} />
            Menu
        </li>
        <li>
            <FontAwesomeIcon icon={faIdBadge} />
            About
        </li>
        <li>
            <FontAwesomeIcon icon={faUser}/>
            Profile
        </li>
        <li>
            <FontAwesomeIcon icon={faGear}/>
            Settings
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;