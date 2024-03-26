import Image from "next/image";
import { SignOut } from "@styled-icons/octicons";
import { User } from "@styled-icons/boxicons-regular";
import { HelpCircle } from "@styled-icons/boxicons-regular";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MenuProfileProps } from "./types";
import { useRouter } from "next/router";

const MenuProfile = ({
  setShowMenu,
  isOpen,
  avatar,
  username,
}: MenuProfileProps) => {
  const [animationOff, setAnimationOff] = useState<boolean>(false);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setAnimationOff(false);
    }
  }, [isOpen]);

  const close = () => {
    setAnimationOff(true);
    setTimeout(() => setShowMenu(false), 280);
  };

  return (
    <>
      <div
        onClick={() => close()}
        className="fixed top-0 left-0 w-screen h-screen"
      />
      <div
        className={`
        ${animationOff ? `animate-height-out` : `animate-height-in`}
        absolute z-10  text-white top-20  overflow-hidden bg-[#141519] shadow-2xl right-0 w-[300px]`}
      >
        <div className="flex items-center gap-3 p-4 border-b border-[#525252] cursor-default group">
          <div className="flex items-center justify-center rounded-full w-14 h-14">
            {avatar ? (
              <Image
                alt="foto de perfil"
                src={`${avatar}`}
                width={56}
                height={56}
                className="object-cover rounded-full"
              />
            ) : (
              <div className="flex items-center justify-center w-10 h-10 text-white uppercase bg-blue-900 rounded-full">
                {username?.slice(0, 2) as string}
              </div>
            )}
          </div>
          <div>
            <span className="text-xl font-medium">{username}</span>
            <div className="flex items-end gap-1">
              <span className="text-sm font-medium text-white font-korataki">
                GPDA
              </span>
            </div>
          </div>
        </div>

        <div className="border-b border-[#525252]">
          <Link href={"/account"} passHref>
            <a className="flex items-center gap-2 p-4 cursor-pointer hover:bg-black">
              <User size={20} className="text-secundary" />
              <span className="text-sm font-medium">Meu perfil</span>
            </a>
          </Link>
          <Link href={"/suporte"} passHref>
            <a className="flex items-center gap-2 p-4 cursor-pointer hover:bg-black">
              <HelpCircle size={20} className="text-secundary" />
              <span className="text-sm font-medium">Suporte</span>
            </a>
          </Link>
        </div>

        <div
          onClick={() => router.replace(`/logout`)}
          className="flex items-center p-4 cursor-pointer hover:bg-black"
        >
          <SignOut size={20} className="text-secundary" />
          <span className="ml-2 text-sm font-medium">Sair</span>
        </div>
      </div>
    </>
  );
};

export default MenuProfile;
