import { useState } from "react";
import { IconButton, Table, TrashIcon, EditIcon } from "evergreen-ui";
import { useRouter } from "next/router";
import DialogDelete from "@global-components/DialogDelete";
import Loading from "@global-components/Loading";
import TableHead from "@global-components/Table/TableHead";
import TableRow from "@global-components/Table/TableRow";
import TableWrapper from "@global-components/Table/TableWrapper";
import { useDeleteCategories, useListCategories } from "@services/categories";
import { keyGetCategories } from "@services/categories/keys";
import { EmptyStateStyled } from "./styles";

export default function CategoryTable() {
  const history = useRouter();
  const { data, isLoading } = useListCategories(1);
  const [deleteItem, setDeleteItem] = useState(null);
  const [dialogDelete, setDialogDelete] = useState(false);

  return (
    <TableWrapper>
      <TableHead
        labels={[
          { title: `ID` },
          { title: `Nome` },
          { title: `Descrição` },
          { title: `Tipo` },
          { title: `Ações`, flexBasis: 140 },
        ]}
      />
      {isLoading && <Loading>Carregando...</Loading>}
      {!isLoading && (
        <Table.Body>
          {data?.length > 0 ? (
            data.map((item, idx) => (
              <TableRow
                key={idx}
                values={[
                  { value: item.id },
                  { value: item.name },
                  { value: item.description },
                  { value: item.type },
                ]}
              >
                <IconButton
                  icon={EditIcon}
                  onClick={() => {
                    history.push(`/categories/${item?.id}/edicao`);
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
              <p>Você não possui nenhuma categoria.</p>
            </EmptyStateStyled>
          )}
        </Table.Body>
      )}

      <DialogDelete
        text="categoria"
        item={deleteItem}
        show={dialogDelete}
        setShow={setDialogDelete}
        api={useDeleteCategories}
        customApi={keyGetCategories}
      />
    </TableWrapper>
  );
}
