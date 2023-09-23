import { useRouter } from "next/router";
import AvatarDemo from "@global-components/Avatar";
import {
  Dropdown,
  DropdownItem,
  DropdownSeparator,
} from "@global-components/Dropdown";
import { User } from "@entities/User";
import { IconButton } from "./styles";

type Props = {
  user: User;
};

const DropdownHeader = ({ user }: Props) => {
  const router = useRouter();

  return (
    <Dropdown
      content={
        <div className="text-base text-[#adbac7]">
          <div className="flex items-center gap-3 p-2 pl-4">
            <AvatarDemo
              src={`https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80`}
              username={user?.username}
              size={`lg`}
            />
            <span>{user?.username}</span>
          </div>

          <div className="my-1">
            <DropdownSeparator />
          </div>
          <DropdownItem onClick={() => router.push(`/account`)}>
            <div className="flex items-center gap-2 p-2 pl-4">
              <span>Account</span>
            </div>
          </DropdownItem>
          <div className="my-1">
            <DropdownSeparator />
          </div>
          <DropdownItem onClick={() => router.replace(`/logout`)}>
            <div className="flex items-center gap-2 p-2 pl-4 text-red-500">
              <span>Sign Out</span>
            </div>
          </DropdownItem>
        </div>
      }
    >
      <IconButton aria-label="Abrir Menu">
        <div className="relative flex items-center justify-end h-[46px] gap-4">
          <AvatarDemo
            src={`https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80`}
            username={user?.username}
            size={`lg`}
          />
          <div className="absolute top-[-3px] right-[-2px] w-4 h-4 my-1 cursor-pointer bg-blue-400 border-2 border-[#2D333B] rounded-full z-2"></div>
        </div>
      </IconButton>
    </Dropdown>
  );
};

export default DropdownHeader;
