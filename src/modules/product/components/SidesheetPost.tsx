import { Pane, SideSheet, Position, Heading } from "evergreen-ui";
import EditPost from "@post/screens/Edit";
import { usePostItem } from "@global-stores/usePostItem";

const SidesheetPost = () => {
  const showPostItem = usePostItem((state) => state.show);
  const postItem = usePostItem((state) => state.post);
  const setShowPostItem = usePostItem((state) => state.setShowPostItem);
  const setPostItem = usePostItem((state) => state.setPostItem);

  return (
    <SideSheet
      isShown={showPostItem}
      onCloseComplete={() => {
        setShowPostItem(false);
        setPostItem(null);
      }}
      width={`auto`}
      position={Position.RIGHT}
    >
      <Pane zIndex={1} flexShrink={0} elevation={0} backgroundColor="#1c2128">
        <Pane padding={16}>
          <Heading size={600} color="white">
            Post
          </Heading>
        </Pane>
      </Pane>
      <EditPost item={postItem} external={true} />
    </SideSheet>
  );
};

export default SidesheetPost;
