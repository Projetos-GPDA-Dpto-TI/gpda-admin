import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { usePostItem } from "@global-stores/usePostItem";
import { useGetProduct } from "@services/products";
import Course from "@product/components/Course";
import FirstSteps from "@product/components/FirstSteps";
import QA from "@product/components/QA";
import Reports from "@product/components/Reports";
import SidesheetPost from "@product/components/SidesheetPost";
import Wallet from "@product/components/Wallet";

const ProductsView = () => {
  const router = useRouter();
  const id = parseInt(router?.query?.id as string, 10);
  const showPostItem = usePostItem((state) => state.show);
  const [tab, setTab] = useState(router?.query?.tab || `first_steps`);
  const [tabs, setTabs] = useState([
    {
      id: `first_steps`,
      name: `Primeiros Passos`,
    },
    {
      id: `reports`,
      name: `Relatórios`,
    },
    {
      id: `wallet`,
      name: `Carteira`,
    },
    {
      id: `course`,
      name: `Curso`,
    },
    {
      id: `qa`,
      name: `Perguntas e Respostas`,
    },
  ]);

  const { data: product } = useGetProduct(id, {
    onSuccess: (item) => {
      const newTabs = [];
      if (item.has_first_steps) {
        newTabs.push({
          id: `first_steps`,
          name: `Primeiros Passos`,
        });
      }
      if (item.has_report) {
        newTabs.push({
          id: `reports`,
          name: `Relatórios`,
        });
      }
      if (item.has_wallet) {
        newTabs.push({
          id: `wallet`,
          name: `Carteira`,
        });
      }
      if (item.has_course) {
        newTabs.push({
          id: `course`,
          name: `Curso`,
        });
      }
      if (item.has_qa) {
        newTabs.push({
          id: `qa`,
          name: `Perguntas e Respostas`,
        });
      }
      setTabs(tabs);
      setTab(router?.query?.tab || `first_steps`);
    },
  });

  return (
    <div className="container relative flex flex-col justify-center px-4 mx-auto mt-10">
      <Link href={`/products`} passHref>
        <a className="mb-8 font-medium text-white hover:underline">
          {`<-`} voltar
        </a>
      </Link>
      <div className="flex flex-col mb-6">
        <h1 className="text-2xl text-white">Produto: {product?.name}</h1>
        <p className="text-sm text-gray-300">{product?.description}</p>
        <div className="mt-6 mb-4">
          <ul
            className="flex flex-wrap -mb-px text-sm font-medium text-center"
            role="tablist"
          >
            {tabs.map((item) => (
              <li key={item.id} className="mr-2" role="presentation">
                <button
                  onClick={() => setTab(item.id)}
                  className={`inline-block p-4 text-white border-b-2 rounded-t-lg ${
                    tab === item.id
                      ? `border-gray-300 text-gray-300`
                      : `hover:border-gray-300 hover:text-gray-300 border-transparent`
                  }`}
                  id={`${item.id}-tab`}
                  type="button"
                  role="tab"
                  aria-controls={item.name}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
          {tab === `first_steps` && <FirstSteps product={product} />}
          {tab === `reports` && <Reports product={product} />}
          {tab === `wallet` && <Wallet product={product} />}
          {tab === `course` && <Course product={product} />}
          {tab === `qa` && <QA product={product} />}
        </div>
      </div>
      {showPostItem && <SidesheetPost />}
    </div>
  );
};

export default ProductsView;
