import { useState, useCallback } from "react";
import {
  Dialog,
  FileCard,
  FileRejection,
  FileUploader,
  TextInputField,
  toaster,
} from "evergreen-ui";
import { useUploadImage } from "@services/upload";
import { IMAGE_URL } from "@configs/environment";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (value: string) => void;
  variant: "image" | "video";
}

const ChooseMediaDialog = ({ isOpen, onClose, onConfirm, variant }: Props) => {
  const [text, setText] = useState<string>(``);
  const [files, setFiles] = useState<File[]>([]);
  const [fileRejections, setFileRejections] = useState<FileRejection[]>([]);

  const { mutate: onUpload, isLoading: isUploading } = useUploadImage({
    onSuccess: (res) => {
      onConfirm(`${IMAGE_URL}/${res.id}/public`);
      onReset();
    },
    onError: () => {
      toaster.danger(
        `Ocorreu um erro ao fazer o upload da imagem, tente novamente.`,
        {
          id: `image-article-upload`,
        }
      );
    },
  });

  const handleChange = useCallback((file) => setFiles([file[0]]), []);

  const handleRejected = useCallback(
    (file) => setFileRejections([file[0]]),
    []
  );

  const handleRemove = useCallback(() => {
    setFiles([]);
    setFileRejections([]);
  }, []);

  const onReset = () => {
    handleRemove();
    setText(``);
    onClose();
  };

  const onSubmit = () => {
    if (!!files?.length) {
      const form = new FormData();
      form.append(`file`, files[0]);
      onUpload(form);
      return;
    }

    onConfirm(text);
    onReset();
  };

  return (
    <Dialog
      isShown={isOpen}
      title="Adicionar Media"
      onCancel={onReset}
      onCloseComplete={onReset}
      onConfirm={onSubmit}
      cancelLabel="Cancelar"
      confirmLabel="Salvar"
      isConfirmDisabled={!files?.length && !text}
      isConfirmLoading={isUploading}
    >
      <TextInputField
        label="URL"
        placeholder="https://exemplo.com.r"
        value={text}
        onChange={(event) => setText(event.target.value)}
        disabled={!!files?.length}
      />

      {variant === `image` && (
        <FileUploader
          disabled={!!text}
          label="Upload de Arquivo"
          description="Você pode selecionar 1 arquivo."
          maxSizeInBytes={(50 * 1024) ** 2}
          maxFiles={1}
          onChange={handleChange}
          onRejected={handleRejected}
          renderFile={(file) => {
            const { name, size, type } = file;
            const fileRejection = fileRejections.find(
              (item) => item.file === file
            );
            const { message } = fileRejection || {};

            return (
              <FileCard
                key={name}
                isInvalid={fileRejection != null}
                name={name}
                onRemove={handleRemove}
                sizeInBytes={size}
                type={type}
                validationMessage={message}
              />
            );
          }}
          values={files}
        />
      )}
    </Dialog>
  );
};

export default ChooseMediaDialog;
