import { useState } from "react";
import {
  Pane,
  EditIcon,
  TrashIcon,
  AddToArtifactIcon,
  DownloadIcon,
} from "evergreen-ui";
import { useRouter } from "next/router";

//components
import CustomButton from "@global-components/CustomButton";
import DialogDelete from "@global-components/DialogDelete";
import {
  useDeleteGroup,
  useDeleteGroupItem,
  useGetGroups,
} from "@services/groupItems";
import { keyGetGroups } from "@services/groupItems/keys";
import ManageGroupModal from "./components/ManageGroupModal";
import ManageVideoModal from "./components/ManageVideoModal";
import {
  Container,
  TitleGroup,
  BoxList,
  ListGroup,
  BoxAddToList,
  BoxNameItem,
  ListItem,
  BoxActions,
} from "./styles";

const CourseGridVideos = () => {
  //hooks
  const router = useRouter();
  const id = parseInt(router?.query?.id as string, 10);
  //states
  const [showModalGroup, setShowModalGroup] = useState(false);
  const [showModalVideo, setShowModalVideo] = useState(false);
  const [showDeleteVideo, setShowDeleteVideo] = useState(false);
  const [showDeleteGroup, setShowDeleteGroup] = useState(false);
  const [itemSelected, setItemSelected] = useState<any>({});
  const [load, setLoad] = useState(false);

  const groups = useGetGroups(id);

  return (
    <Container>
      <CustomButton
        onClick={() => {
          setShowModalGroup(true);
          setItemSelected({ order: groups?.data?.length + 1 });
        }}
      >
        Novo Grupo
      </CustomButton>
      <BoxList marginTop="2rem">
        {load ? (
          <div>Carregando...</div>
        ) : (
          groups?.data?.map((item, idx) => (
            <ListGroup key={idx}>
              <TitleGroup>
                <span>{item?.title}</span>
                <Pane display="flex" alignItems="center">
                  <BoxAddToList
                    onClick={() => {
                      setShowModalGroup(true);
                      setItemSelected({ ...item });
                    }}
                  >
                    <EditIcon width="20px" height="20px" color="#6A7380" />
                  </BoxAddToList>
                  <BoxAddToList
                    onClick={() => {
                      setShowModalVideo(true);
                      setItemSelected({
                        course_id: item?.course_id || 0,
                        course_group_id: item?.id || 0,
                        order: item?.course_item?.length + 1,
                      });
                    }}
                  >
                    <AddToArtifactIcon width="20px" height="20px" />
                  </BoxAddToList>
                  {Boolean(item?.course_item?.length) === false && (
                    <BoxAddToList>
                      <TrashIcon
                        width="20px"
                        height="20px"
                        color="#bf0e08"
                        onClick={() => {
                          setShowDeleteGroup(true);
                          setItemSelected(item);
                        }}
                      />
                    </BoxAddToList>
                  )}
                </Pane>
              </TitleGroup>

              {item?.course_item?.length > 0 &&
                item?.course_item?.map((child, child_idx) => (
                  <ListItem key={child_idx}>
                    <BoxNameItem>
                      <span>{child?.title}</span>
                    </BoxNameItem>
                    <BoxActions>
                      <BoxAddToList
                        onClick={() => {
                          setShowModalVideo(true);
                          setItemSelected(child);
                        }}
                      >
                        <EditIcon width="20px" height="20px" color="#6A7380" />
                      </BoxAddToList>
                      <BoxAddToList
                        onClick={() => {
                          setItemSelected(child);
                          setShowDeleteVideo(true);
                        }}
                      >
                        <TrashIcon width="20px" height="20px" color="#bf0e08" />
                      </BoxAddToList>
                      <BoxAddToList
                        onClick={() => {
                          console.log(`download`);
                        }}
                      >
                        <DownloadIcon
                          width="20px"
                          height="20px"
                          color="#1070CA"
                        />
                      </BoxAddToList>
                    </BoxActions>
                  </ListItem>
                ))}
            </ListGroup>
          ))
        )}
      </BoxList>
      {showModalGroup && (
        <ManageGroupModal
          show={showModalGroup}
          item={itemSelected}
          setLoad={setLoad}
          onClose={() => {
            setShowModalGroup(false);
            setItemSelected({});
            setLoad(false);
          }}
        />
      )}

      <ManageVideoModal
        show={showModalVideo}
        setLoad={setLoad}
        item={itemSelected}
        onClose={() => {
          setShowModalVideo(false);
          setItemSelected({});
          setLoad(false);
        }}
      />
      <DialogDelete
        text="grupo"
        item={itemSelected}
        message={`Você realmente deseja excluir o grupo "<b>${itemSelected?.title}</b>"?`}
        api={useDeleteGroup}
        show={showDeleteGroup}
        customApi={() => keyGetGroups(id)}
        setShow={setShowDeleteGroup}
      />
      <DialogDelete
        text="video"
        item={itemSelected}
        message={`Você realmente deseja excluir o video "<b>${itemSelected?.title}</b>"?`}
        api={useDeleteGroupItem}
        show={showDeleteVideo}
        setShow={setShowDeleteVideo}
        customApi={() => keyGetGroups(id)}
      />
    </Container>
  );
};

export default CourseGridVideos;
