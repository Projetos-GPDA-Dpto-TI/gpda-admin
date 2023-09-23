import { useCallback, useEffect, useMemo, useState } from "react";
import { toaster } from "evergreen-ui";
import { useRouter } from "next/router";
import { useDropzone } from "react-dropzone";
import { useUploadImage } from "@services/upload";
import { CustomFilePdf, CustomVideo } from "./styles";

const Upload = ({ setValue, field, data, title, acceptType = `image` }) => {
  const router = useRouter();
  const id = parseInt(router?.query?.id as string, 10);
  const [image, setImage] = useState(``);
  const [acceptDropzone, setAcceptDropzone] = useState({});
  const [rnd, setRnd] = useState(Math.random().toString());
  const [maxDropzone, setMaxDropzone] = useState(0);
  const [maxFile, setMaxFile] = useState(``);

  const { mutate: mutateUpload, isLoading: isLoadingUpload } = useUploadImage({
    onSuccess: async (response) => {
      setValue(field, response.id);
      setImage(response.id);
      setRnd(Math.random().toString());
    },
    onError: () => {
      toaster.danger(`Ocorreu um erro ao enviar foto`, { id: `imageUpload` });
    },
  });

  const onDrop = useCallback(async (acceptedFiles) => {
    if (acceptedFiles.length === 0) return;

    console.log(`add`, acceptedFiles);
    const form = new FormData();
    form.append(`file`, acceptedFiles[0]);
    console.log(form);
    mutateUpload(form);
  }, []);

  const { getRootProps, getInputProps, fileRejections } = useDropzone({
    onDrop,
    accept: acceptDropzone,
    maxSize: maxDropzone,
    multiple: false,
  });

  useEffect(() => {
    if (data) {
      setImage(data);
    } else {
      setImage(``);
    }
  }, [data]);

  useEffect(() => {
    if (acceptType.includes(`ebook`)) {
      setMaxDropzone(50000000);
      setAcceptDropzone({ "application/pdf": [`.pdf`] });
      setMaxFile(`PDF de até 50MB`);
    } else if (acceptType.includes(`video`)) {
      setMaxDropzone(500000000);
      setAcceptDropzone({ "video/*": [`.mp4`] });
      setMaxFile(`Vídeo de até 500MB`);
    } else {
      setMaxDropzone(2000000);
      setAcceptDropzone({ "image/*": [`.png`, `.jpeg`] });
      setMaxFile(`PNG, JPG de até 2MB`);
    }
  }, [acceptType]);

  useEffect(() => {
    if (fileRejections.length > 0 && fileRejections[0]?.errors) {
      console.log({
        title: `Informação`,
        message: fileRejections[0].errors[0]?.message.includes(`larger`)
          ? `Imagem muito grande`
          : fileRejections[0].errors[0]?.message,
        isVisible: true,
        type: `warning`,
        id: id,
      });
    }
  }, [fileRejections]);

  const customFile = useMemo(() => {
    if (acceptType.includes(`ebook`)) {
      return <CustomFilePdf height={`150px`} width={`150px`} color="#d7dae0" />;
    } else if (acceptType.includes(`video`)) {
      return <CustomVideo height={`150px`} width={`150px`} color="#d7dae0" />;
    } else {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          id={rnd}
          alt={title}
          className="block object-cover m-auto mt-4 max-h-56"
          src={`https://imagedelivery.net/6dVHODlCAIw-kfLb1jH0Mg/${image}/public`}
        />
      );
    }
  }, [image]);

  return (
    <div className="max-w-[1224px] mb-6 w-full px-6">
      <label
        htmlFor="foto"
        className="block text-sm font-medium leading-5 text-gray-700"
      >
        {title}
      </label>
      <div className="flex flex-col justify-center w-full px-6 pt-5 pb-6 mt-2 border-2 border-gray-300 border-dashed rounded-md h-96">
        {!Boolean(image) ? (
          <div
            className="text-center cursor-pointer focus:outline-none hover:outline-none"
            {...getRootProps()}
          >
            <svg
              className="w-12 h-12 mx-auto text-gray-400"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="mt-1 text-sm text-gray-600">
              <input
                {...getInputProps()}
                onClick={(e) => {
                  setValue(e);
                  console.log(e);
                }}
              />
              <button
                type="button"
                className="font-medium text-yellow-400 transition duration-150 ease-in-out hover:text-yellow-400 focus:outline-none focus:underline"
              >
                Clique ou arraste um(a) {title.toLowerCase()}
              </button>
            </p>
            <p className="mt-1 text-xs text-gray-500">{maxFile}</p>
          </div>
        ) : (
          <div
            className="flex flex-col items-center cursor-pointer"
            {...getRootProps()}
          >
            {image?.length > 0 && (
              <div>
                <span className="text-xs text-gray-500">{image}</span>
              </div>
            )}
            <input {...getInputProps()} />
            {customFile}
            <div className="mt-4 text-center">
              <p className="font-medium text-yellow-400 transition duration-150 ease-in-out hover:text-yellow-400 focus:outline-none focus:underline">
                Clique ou arraste um(a) {title.toLowerCase()}
              </p>
              <p className="mt-1 text-xs text-gray-500">{maxFile}</p>
            </div>
          </div>
        )}
        {isLoadingUpload && <p>Enviando...</p>}
      </div>
    </div>
  );
};

export default Upload;
