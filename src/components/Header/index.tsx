import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import SideSheet from "./components/sidesheet";
import { MenuToggle, MenuToggleSpan } from "./components/sidesheet/styles";
import { Container } from "./styles";
import MenuProfile from "./DropdownHeader";
import Image from "next/image";
import { ArrowDownS } from "@styled-icons/remix-fill";


const Header = () => {
  const router = useRouter();

  const navigation = [
    { name: `Home`, href: `/`, slug: `home` },
    { name: `Noticias`, href: `/articles`, slug: `articles` },
    { name: `Categorias`, href: `/categories`, slug: `categories` },
    { name: `Produtos`, href: `/products`, slug: `products` },
    { name: `Usuários`, href: `/users`, slug: `users` },
  ];

  const [showMenu, setShowMenu] = useState(false);
  const [animationOff, setAnimationOff] = useState<boolean>(false);
  const [showMenuUser, setShowMenuUser] = useState(false);


  const handlerMenu = () => {
    if (!showMenu) {
      return setShowMenu(true);
    }

    setAnimationOff(true);
    document.body.style.overflow = `unset`;

    setTimeout(() => setShowMenu(false), 295);
  };

  useEffect(() => {
    if (showMenu) {
      setAnimationOff(false);
    }
  }, [showMenu]);

  useEffect(() => {
    if (showMenu) {
      document.body.style.overflow = `hidden`;
    }
  }, [showMenu]);

  return (
    <>
      <Container>
        <div className="container h-full px-6 py-4 mx-auto md:px-0 ">
          <div className="flex items-center justify-between h-full">
            <div className="flex items-center  max-h-[36px] !z-[9999] justify-center h-full mt-2 md:hidden">
              <MenuToggle onClick={() => handlerMenu()}>
                <MenuToggleSpan checked={showMenu}></MenuToggleSpan>
                <MenuToggleSpan checked={showMenu}></MenuToggleSpan>
                <MenuToggleSpan checked={showMenu}></MenuToggleSpan>
              </MenuToggle>
            </div>
            <div className="w-[20%] !z-[9999]">
              <Link href="/" passHref>
                <a className="flex gap-3 text-xl text-white cursor-pointer md:text-2xl font-korataki">
                  GPDA
                </a>
              </Link>
            </div>
            <div className="items-center justify-center hidden space-x-6 md:flex">
              {navigation.map((item) => (
                <Link key={item.name} href={item.href} passHref>
                  <a
                    className={`${
                      router.asPath?.includes(item.slug) ||
                      (router.asPath === `/` && item.slug === `home`)
                        ? `bg-[#1C2128] text-white`
                        : `text-gray-300 hover:bg-[#4b5563] hover:text-white`
                    } px-3 py-2 rounded-md text-sm font-medium`}
                  >
                    {item.name}
                  </a>
                </Link>
              ))}
            </div>
            <div className="flex w-[20%] items-center justify-end gap-5 mr-4 z-2">
              <div className="relative flex items-center gap-4 justify-self-end">
                <div
                  onClick={() => setShowMenuUser(!showMenuUser)}
                  className={`flex items-center h-full px-2 aspect-square gap-1 cursor-pointer group ${showMenuUser && "bg-[#141519]"}`}
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full">
                    {true ? (
                      <Image
                        alt="foto de perfil"
                        src="/assets/images/gpdaUFABC.jpg"
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="flex items-center justify-center w-10 h-10 text-white uppercase bg-blue-900 rounded-full">
                        {/* {user.data?.name?.slice(0, 2) as string} */} C
                      </div>
                    )}
                  </div>
                  <ArrowDownS
                    size={20}
                    className={`duration-200 text-secundary group-hover:translate-y-[2px] text-[#a0a0a0] ${
                      showMenuUser && "rotate-180"
                    }`}
                  />
                </div>
              {showMenuUser && (
                  <MenuProfile
                    username={'coquizin'}
                    avatar={"/assets/images/gpdaUFABC.jpg"}
                    isOpen={showMenuUser}
                    setShowMenu={setShowMenuUser}
                  />
                )}

            </div>
            </div>
          </div>
        </div>
      </Container>

      {showMenu && (
        <SideSheet
          isOpen={showMenu}
          overlay={true}
          onClose={() => handlerMenu()}
          animationOff={animationOff}
        />
      )}
    </>
  );
};

export default Header;
