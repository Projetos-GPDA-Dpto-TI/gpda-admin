import React, { useState, useEffect } from "react";

import {
  Pane,
  SideSheet,
  Position,
  Heading,
  toaster,
  Textarea,
  ErrorIcon,
  TextInputField,
} from "evergreen-ui";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import CustomButton from "@global-components/CustomButton";
import Upload from "@global-components/Upload";
import { queryClient } from "@global-libs/react-query";

import { useCreateGroupItem, useUpdateGroupItem } from "@services/groupItems";
import { keyGetGroups } from "@services/groupItems/keys";
import { CourseItem } from "@services/groupItems/types";
import { CustomLabel, MessageError, CustomCheckbox } from "../styles";

const ManageVideoModal = ({ onClose, item, show, setLoad }) => {
  const router = useRouter();
  const id = parseInt(router.query?.id as string, 10);

  const infoItem = item || {};

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CourseItem>({
    defaultValues: {
      title: ``,
      description: ``,
      course_id: id,
      image: ``,
      visible: true,
      order: 0,
      time: 0,
    },
  });

  const [isVisible, setIsVisible] = useState(true);

  const { mutate: update, isLoading: isLoadingUptade } = useUpdateGroupItem({
    onSuccess: async () => {
      queryClient.refetchQueries(keyGetGroups(id));
      setLoad(false);
      toaster.success(`Atualizado com sucesso`, { id: `groups` });
      onClose();
    },
    onError: () => {
      toaster.danger(`Ocorreu um erro ao atualizar`, { id: `groups` });
      console.log(errors);
    },
  });

  const { mutate: create, isLoading: isLoadingCreate } = useCreateGroupItem({
    onSuccess: async () => {
      await queryClient.invalidateQueries(keyGetGroups(id));
      toaster.success(`Criado com sucesso`, { id: `groups` });
      setLoad(false);
      onClose();
    },
    onError: () => {
      toaster.danger(`Ocorreu um erro ao criar`, { id: `groups` });
    },
  });

  useEffect(() => {
    setLoad(isLoadingCreate || isLoadingUptade);
  }, [isLoadingCreate, isLoadingUptade]);

  useEffect(() => {
    setValue(`title`, item?.title);
    setValue(`description`, item?.description);
    setValue(`image`, item?.image);
    setValue(`video`, item?.video);
    setValue(`visible`, item?.visible);
    setValue(`order`, item?.order);
    setValue(`time`, item?.time);
    setIsVisible(item?.visible);
  }, [item]);

  const onSubmit = (values) => {
    const value = { ...item, ...values, time: parseInt(values.time) };
    console.log(value);
    if (item?.id && item?.id > 0) {
      update(value);
    } else {
      create(value);
    }
  };

  return (
    <SideSheet
      isShown={show}
      onCloseComplete={onClose}
      width={`500px`}
      position={Position.RIGHT}
    >
      <Pane zIndex={1} flexShrink={0} elevation={0} backgroundColor="white">
        <Pane padding={16}>
          <Heading size={600}>
            {infoItem?.id > 0 ? `Atualizar uma aula` : `Adicionar uma aula`}
          </Heading>
        </Pane>
      </Pane>
      <Pane paddingY={`2rem`} paddingX={`1rem`}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CustomLabel>Título da aula</CustomLabel>
          <TextInputField
            height={50}
            name="title"
            {...register(`title`, { required: true })}
          />
          {errors.description?.type === `required` && (
            <MessageError>
              <ErrorIcon color="red" size={14} marginRight={`.5rem`} />
              <span> Este campo é obrigatório</span>
            </MessageError>
          )}
          <Upload
            field="video"
            data={item?.video}
            setValue={(field, url) => setValue(field, url)}
            title="Video"
            acceptType="video"
          />
          <input
            placeholder="Link Video"
            className="w-full px-4 py-2 my-4 border-2 border-dashed border-[#D1D5DB] rounded-md focus-visible:outline-none"
            {...register(`video`)}
          />
          {errors.video?.type === `required` && (
            <MessageError>
              <ErrorIcon color="red" size={14} marginRight={`.5rem`} />
              <span>erro</span>
            </MessageError>
          )}
          <CustomLabel>Tempo de aula:</CustomLabel>
          <TextInputField
            height={50}
            name="time"
            type="number"
            {...register(`time`, { required: true })}
          />
          {errors.time?.type === `required` && (
            <MessageError>
              <ErrorIcon color="red" size={14} marginRight={`.5rem`} />
              <span> Este campo é obrigatório</span>
            </MessageError>
          )}

          <Pane height={20} />

          <Upload
            field="image"
            data={item?.image}
            title="Foto de capa"
            setValue={(field, url) => setValue(field, url)}
            acceptType="Foto de capa"
          />

          <Pane marginTop="0rem">
            <CustomLabel>Descrição</CustomLabel>
            <Textarea
              name="description"
              {...register(`description`)}
              placeholder="Descrição"
            />
          </Pane>
          {errors.description?.type === `required` && (
            <MessageError>
              <ErrorIcon color="red" size={14} marginRight={`.5rem`} />
              <span> Este campo é obrigatório</span>
            </MessageError>
          )}

          <Pane marginTop="20px">
            <CustomCheckbox
              label="Deixar aula visível?"
              name="visible"
              checked={isVisible}
              onChange={() => {
                setValue(`visible`, !isVisible);
                setIsVisible(!isVisible);
              }}
            />
          </Pane>

          <Pane display="flex" justifyContent="flex-end">
            {infoItem?.id > 0 ? (
              <CustomButton>
                {isLoadingUptade ? `Atualizando aula` : `Atualizar aula`}
              </CustomButton>
            ) : (
              <CustomButton>
                {isLoadingCreate ? `Criando aula` : `Criar aula`}
              </CustomButton>
            )}
          </Pane>
        </form>
      </Pane>
    </SideSheet>
  );
};

export default ManageVideoModal;
