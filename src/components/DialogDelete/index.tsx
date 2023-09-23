import { Dialog, toaster } from "evergreen-ui";
import { queryClient } from "@global-libs/react-query";
import { DialogDeleteProps } from "./types";

export default function DialogDelete({
  text,
  item,
  show,
  setShow,
  api,
  message,
  customApi,
}: DialogDeleteProps) {
  const { mutate, isLoading } = api({
    callback: () => setShow(false),
    onSuccess: async () => {
      await queryClient.invalidateQueries(customApi(), {
        active: true,
      });
      toaster.success(`Deletado com sucesso`, { id: `delete-dialog` });
      setShow(false);
    },
    onError: () => {
      toaster.danger(`Ocorreu um erro ao deletar`, { id: `delete-dialog` });
      setShow(false);
    },
  });

  return (
    <Dialog
      isShown={show}
      title={`Excluir ${text}`}
      onCloseComplete={() => setShow(false)}
      isConfirmLoading={isLoading}
      cancelLabel="CANCELAR"
      onConfirm={() => mutate(item?.id)}
      intent="danger"
      confirmLabel={isLoading ? `EXCLUINDO` : `EXCLUIR`}
    >
      <div
        dangerouslySetInnerHTML={{
          __html: message
            ? message
            : `Você realmente deseja excluir a ${text} <b>${
                item?.name || item?.title
              }</b>?`,
        }}
      ></div>
    </Dialog>
  );
}
