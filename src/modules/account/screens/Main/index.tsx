import { useEffect, useState } from "react";
import Image from "next/image";
import {Pencil} from "@styled-icons/evil"
import MenuOptions from "@account/components/MenuOptions";
import {ArrowDownS} from "@styled-icons/remix-fill"
import {CloseOutline} from "@styled-icons/evaicons-outline"

const AccountScreen = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedNav, setSelectedNav] = useState(`dados`);

  const nav = [
    {
      name: `Dados`,
      href: `dados`,
    },
    {
      name: `Alterar Senha`,
      href: `senha`,
    },
    {
      name: `Alterar Email`,
      href: `email`,
    },
    {
        name: `Alterar RA`,
        href: `ra`,
    }
  ]

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
      return;
    }

    document.body.style.overflow = "unset";
    return;
  }, [showModal]);
  return (
    <>
        <div className="w-full">
            <div className="h-[7.5rem] sm:h-[18.75rem] w-full relative">
                <Image src="/assets/images/gpdaUFABC.jpg"
                    alt="UFABC"
                    layout="fill"
                    className="absolute z-[1] object-cover object-center zoom w-full blur-md filter"
                />
            </div>
            <div className="container flex max-w-6xl px-10 md:mx-auto">
                <div className="relative -mt-10 rounded-full h-28 w-28 mr-7 group">
                    <div>
                        <Image
                            src={`/assets/images/gpdaUFABC.jpg`}
                            alt="user"
                            width={128}
                            height={128}
                            className="object-cover object-center z-[2] rounded-full"
                        />
                    </div>
                    <div className="absolute top-0 bottom-0 left-0 right-0 z-[3] rounded-full cursor-pointer items-center justify-center hidden bg-card/60 group-hover:flex">
                        <span className="p-2 px-4 text-sm text-white bg-black rounded-full !opacity-100">Alterar</span>
                    </div>
                    <div className="absolute bottom-0 right-0 z-[4] w-8 h-8 bg-[#1A1F24] border-black border-1 rounded-full flex justify-center items-center">
                        <Pencil size={24} className="text-white" />
                    </div>
                </div>
                <div className="flex flex-col justify-center pt-1 ">
                   <h2 className="text-lg font-medium text-white">Cauli Vilela Ferreira</h2>
                    <p className="font-medium text-gray-300">Coordenador TI</p>
                </div>
            </div>
        </div>
        <div className="container max-w-6xl px-10 py-5 m-auto md:my-10 md:py-10 md:flex">
            <div className="mr-7 hidden flex-col flex-[0_0_15rem] max-w-[15rem] md:flex"> 
                <h1 className="pl-4 text-xl font-medium text-white">
                    Geral
                </h1>
                <ul className="mt-2 space-y-2 ">
                    {nav.map((item, index) => (
                        <li key={index}>
                            <button
                                onClick={() => setSelectedNav(item.href)}
                                className={`${selectedNav === item.href && 'bg-card !text-white'} font-medium flex w-full px-4 py-2 items-center gap-2 text-base text-[#a0a0a0] hover:text-white hover:bg-card`}
                            >
                                <span>{item.name}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
            <button onClick={() => setShowModal(!showModal)} className="text-[#a0a0a0] text-lg mb-5 flex md:hidden items-center gap-2">
                <ArrowDownS size={24} /> <span>Configurações</span> 
            </button>
            <div className="w-full py-8 text-white bg-card">
                <div className="max-w-md mx-auto space-y-2">
                    <MenuOptions selected={selectedNav} />
                </div>
            </div>
        </div>
        {
            showModal && <div className="h-[100vh] w-screen bg-black absolute top-0 z-[10000]">
                <div className="container flex flex-col h-full max-w-6xl mx-auto">
                    <div className="w-full h-full rounded-md bg-card ">
                        <div className="p-5 bg-[#141519] flex justify-between">
                            <h1 className="text-lg font-medium text-white">Configurações</h1>
                            <button onClick={() => setShowModal(false)} className="absolute right-5 top-5">
                                <CloseOutline size={24} className="text-white" />
                            </button>
                        </div>
                        
                        <ul className="p-5 mt-5 space-y-2">
                            <h1 className="pl-4 mb-5 text-lg font-medium text-white">
                                Geral
                            </h1>
                            {nav.map((item, index) => (
                                <li key={index}>
                                    <button
                                        onClick={() => {setSelectedNav(item.href); setShowModal(false)}}
                                        className={`${selectedNav === item.href && 'bg-card !text-white'} font-medium flex w-full px-4 py-2 items-center gap-2 text-base text-[#a0a0a0] hover:text-white hover:bg-card`}
                                    >
                                        <span>{item.name}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        }                   
    </>
  );
};

export default AccountScreen;
