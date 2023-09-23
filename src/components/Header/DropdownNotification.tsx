import { Notifications } from "@styled-icons/material-outlined";

import {
  Dropdown,
  DropdownSeparator,
  DropdownItem,
} from "@global-components/Dropdown";

import { IconButton } from "./styles";

const DropdownNotification = () => {
  const notification = [
    {
      message: `If you're familiar with the discouraging number of abandoned carts that never receive the love and care they deserve, this notification will speak to you.`,
    },
    {
      message: `Joe Coffee is an application that allows independent coffee shops to accept mobile orders and payments at no additional cost.`,
    },
    {
      message: `Our client Evino sees impressive returns from their push campaigns, In an average week, their push notifications convert to 1,800 orders and an estimated 8 percent of their total revenue.`,
    },
  ];

  return (
    <Dropdown
      content={
        <div className="text-base w-[350px] text-[#adbac7]">
          <div className="h-[38px] pl-4 flex gap-2 justify-between items-center">
            <span> Notifications</span>
          </div>
          <div className="my-1">
            <DropdownSeparator />
          </div>
          {notification.map((item, idx) => (
            <DropdownItem key={idx}>
              <div className="p-2 pl-4">
                <span>{item?.message}</span>
              </div>
            </DropdownItem>
          ))}
        </div>
      }
    >
      <IconButton aria-label="Abrir Menu">
        <div className=" flex relative justify-center text-gray-300 cursor-pointer items-center h-[40px] w-[40px] rounded-full  hover:text-white">
          <Notifications size={30} />
          <div className="absolute top-[2px] right-[8px] w-3 h-3 my-1 cursor-pointer bg-red-400 border-2 border-[#2D333B] rounded-full z-2"></div>
        </div>
      </IconButton>
    </Dropdown>
  );
};

export default DropdownNotification;
