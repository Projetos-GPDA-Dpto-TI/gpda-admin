import { useState, useEffect } from "react";
import {
  Pane,
  SideSheet,
  Position,
  Heading,
  TextInputField,
  toaster,
} from "evergreen-ui";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import CustomButton from "@global-components/CustomButton";
import { queryClient } from "@global-libs/react-query";
import { useCreateGroup, useUpdateGroup } from "@services/groupItems";
import { keyGetGroups } from "@services/groupItems/keys";
import { GroupProps } from "@services/groupItems/types";
import { CustomLabel, MessageError, CustomCheckbox } from "../styles";

const ManageGroupModal = ({ onClose, item, show, setLoad }) => {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(true);
  const id = parseInt(router.query?.id as string, 10);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<GroupProps>({
    defaultValues: {
      title: ``,
      course_id: id,
      visible: true,
      total_time: 0,
    },
  });

  const { mutate: update, isLoading: isLoadingUptade } = useUpdateGroup({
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

  const { mutate: create, isLoading: isLoadingCreate } = useCreateGroup({
    onSuccess: async () => {
      await queryClient.invalidateQueries(keyGetGroups(id));
      toaster.success(`Criado com sucesso`, { id: `groups` });
      setLoad(false);
      reset({
        title: ``,
        visible: true,
      });
      onClose();
    },
    onError: () => {
      toaster.danger(`Ocorreu um erro ao criar`, { id: `groups` });
    },
  });

  useEffect(() => {
    setLoad(isLoadingCreate || isLoadingUptade);
  }, [isLoadingCreate, isLoadingUptade]);

  const onSubmit = (values) => {
    const value = { ...values, id: item?.id };
    console.log(value);
    if (item?.id && item?.id > 0) {
      update(value);
    } else {
      create(value);
    }
  };

  useEffect(() => {
    if (item?.id && item?.id > 0) {
      setIsVisible(item?.visible);
      setValue(`title`, item?.title);
      setValue(`visible`, item?.visible);
    }
  }, [item, setValue]);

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
            {item?.id > 0 ? `Editar um grupo` : `Criar um grupo`}
          </Heading>
        </Pane>
      </Pane>
      <Pane paddingY={`2rem`} paddingX={`1rem`}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CustomLabel>Título do grupo</CustomLabel>
          <TextInputField
            height={50}
            name="title"
            {...register(`title`, { required: true })}
          />
          <MessageError>
            {errors.title?.type === `required` && `Este campo é obrigatório`}
          </MessageError>
          <Pane marginTop="20px">
            <CustomCheckbox
              label="Deixar grupo visível?"
              name="visible"
              checked={isVisible}
              onChange={() => {
                setValue(`visible`, !isVisible);
                setIsVisible(!isVisible);
              }}
            />
          </Pane>
          <Pane display="flex" justifyContent="flex-end">
            {item?.id > 0 ? (
              <CustomButton>
                {isLoadingUptade ? `Atualizando grupo` : `Atualizar grupo`}
              </CustomButton>
            ) : (
              <CustomButton>
                {isLoadingCreate ? `Criando grupo` : `Criar grupo`}
              </CustomButton>
            )}
          </Pane>
        </form>
      </Pane>
    </SideSheet>
  );
};

export default ManageGroupModal;
