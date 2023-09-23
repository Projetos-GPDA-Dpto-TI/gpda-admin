import { useState } from "react";
import { IconButton, Table, TrashIcon, EditIcon } from "evergreen-ui";
import { useRouter } from "next/router";
import { EmptyStateStyled } from "modules/categories/screens/Categorias/styles";
import DialogDelete from "@global-components/DialogDelete";
import Loading from "@global-components/Loading";
import CustomTable from "@global-components/Table/TableHead";

import TableRow from "@global-components/Table/TableRow";

import TableWrapper from "@global-components/Table/TableWrapper";
import { useDeleteCourses, useListCourses } from "@services/courses";
import { keyListCourses } from "@services/courses/keys";

export default function CourseTable() {
  const history = useRouter();
  const data = useListCourses();
  const [deleteItem, setDeleteItem] = useState(null);
  const [dialogDelete, setDialogDelete] = useState(false);

  return (
    <TableWrapper>
      <CustomTable
        labels={[
          { title: `ID` },
          { title: `Criado em` },
          { title: `Título` },
          { title: `Categoria` },
          { title: `Tipo` },
          { title: `Preço` },
          { title: `Ações`, flexBasis: 140 },
        ]}
      />
      {data?.isLoading && <Loading>Carregando...</Loading>}
      {!data?.isLoading && (
        <Table.Body>
          {data?.data?.length > 0 ? (
            data?.data?.map((item, idx) => (
              <TableRow
                key={idx}
                values={[
                  { value: item.id },
                  { value: item.created_at },
                  { value: item.title },
                  { value: item.category?.name },
                  { value: item.type === 1 ? `Curso` : `Ebook` },
                  { value: item.price },
                ]}
              >
                <IconButton
                  icon={EditIcon}
                  onClick={() => {
                    history.push(`/courses/${item?.id}/edicao`);
                  }}
                />
                <IconButton
                  marginLeft={10}
                  icon={TrashIcon}
                  intent="danger"
                  onClick={() => {
                    setDeleteItem(item);
                    setDialogDelete(true);
                  }}
                />
              </TableRow>
            ))
          ) : (
            <EmptyStateStyled>
              <p>Você não possui nenhuma curso.</p>
            </EmptyStateStyled>
          )}
        </Table.Body>
      )}

      <DialogDelete
        text="curso"
        item={deleteItem}
        show={dialogDelete}
        setShow={setDialogDelete}
        api={useDeleteCourses}
        customApi={keyListCourses}
      />
    </TableWrapper>
  );
}
