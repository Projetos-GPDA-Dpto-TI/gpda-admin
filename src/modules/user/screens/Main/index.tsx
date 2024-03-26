import Image from "next/image";
import Link from "next/link";
import { useListUsers } from "@services/user";
import { IMAGE_URL } from "@configs/environment";

const Users = () => {
  const { data } = useListUsers();

  const getDate = (date) => {
    if (!date) {
      return ``;
    }

    return new Date(date).toLocaleDateString(`pt-BR`, {
      hour: `2-digit`,
      minute: `2-digit`,
      year: `numeric`,
      month: `2-digit`,
      day: `2-digit`,
    });
  };

  const getRole = (role) => {
    switch (role) {
      case 1:
        return `Usuário`;
      case 2:
        return `Editor`;
      case 3:
        return `Admin`;
    }
  };

  return (
    <div className="container relative flex flex-col justify-center px-4 mx-auto mt-10 mb-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl text-white">Usuários</h1>
      </div>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-400">
          <thead className="text-xs text-gray-400 bg-gray-700">
            <tr>
              <th scope="col" className="px-4 py-3"></th>
              <th scope="col" className="px-4 py-3">
                ID
              </th>
              <th scope="col" className="px-4 py-3">
                Criado em
              </th>
              <th scope="col" className="px-4 py-3">
                Nome
              </th>
              <th scope="col" className="px-4 py-3">
                E-mail
              </th>
              <th scope="col" className="px-4 py-3">
                Telefone
              </th>
              <th scope="col" className="px-4 py-3">
                Permissão
              </th>
              <th scope="col" className="px-4 py-3">
                Ban
              </th>
              <th scope="col" className="px-2 py-3">
                <span className="sr-only">Açōes</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {data && data.map((item) => (
              <tr key={item?.id} className="bg-gray-800 border-gray-700">
                <td className="px-4 py-4 text-white">
                  {item?.image ? (
                    <Image
                      src={`${IMAGE_URL}/${item?.image}/public`}
                      alt={item.name}
                      className="object-cover w-full h-full"
                      width={80}
                      height={80}
                    />
                  ) : (
                    ``
                  )}
                </td>
                <td className="px-4 py-4 text-white">{item?.id}</td>
                <td className="px-4 py-4 text-white">
                  {getDate(item?.created_at)}
                </td>
                <td className="px-4 py-4 text-white">{item?.name}</td>
                <td className="px-4 py-4 text-white">{item?.email}</td>
                <td className="px-4 py-4 text-white">{item?.phone}</td>
                <td className="px-4 py-4 text-white">{getRole(item?.role)}</td>
                <td className="px-4 py-4 text-white">
                  {item?.ban ? `Sim` : `Não`}
                </td>
                <td className="px-2 py-4 text-right text-white">
                  <div className="flex items-center justify-center space-x-4">
                    <Link href={`/users/${item?.id}`} passHref>
                      <a className="px-4 py-2 text-sm font-medium text-white bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-gray-700 hover:border-gray-600 focus:ring-gray-700">
                        Detalhe
                      </a>
                    </Link>
                  </div>
                </td>
              </tr>
            ))}

            {data?.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-4 text-2xl text-center text-white"
                >
                  Nenhum registro encontrado
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
