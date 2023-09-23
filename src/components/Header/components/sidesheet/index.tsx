import { useEffect, useRef } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { StyledContent, StyledOverlay } from "./styles";
import { SideSheetProps } from "./types";

const SideSheet = ({ overlay, animationOff, onClose }: SideSheetProps) => {
  const ulRef = useRef<HTMLUListElement | null>(null);

  const navigation = [
    { name: `Home`, href: `/`, slug: `home` },
    { name: `Noticias`, href: `/articles`, slug: `articles` },
    { name: `Categorias`, href: `/categories`, slug: `categories` },
    { name: `Produtos`, href: `/products`, slug: `products` },
    { name: `Usuários`, href: `/users`, slug: `users` },
  ];

  useEffect(() => {
    const ulElement = ulRef.current;

    if (ulElement) {
      const liElements = ulElement.querySelectorAll(`li`);

      liElements.forEach((li, index) => {
        // Aplicar a classe de animação com atraso
        setTimeout(() => {
          console.log(`aplicando animação`);
          li.classList.add(`animate-fade-in`);
        }, index * 100);
      });
    }
  }, []);

  return createPortal(
    <>
      {overlay && <StyledOverlay onClick={onClose} disappear={animationOff} />}

      <StyledContent disappear={animationOff}>
        <ul ref={ulRef} className="flex flex-col gap-4 mt-20">
          {navigation.map((item) => (
            <li
              key={item.slug}
              className="pb-2 transition-all border-b opacity-0 border-gray-400/30"
            >
              <Link passHref href={item.href}>
                <a onClick={onClose}>
                  <p className="text-[1.1rem] w-full duration-200 ">
                    {item.name}
                  </p>
                </a>
              </Link>
            </li>
          ))}
        </ul>
      </StyledContent>
    </>,
    document.body
  );
};

export default SideSheet;
