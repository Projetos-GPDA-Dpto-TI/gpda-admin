import { useState } from "react";
import { Image } from "@styled-icons/material/Image";
import {
  createBlockquotePlugin,
  createBoldPlugin,
  createCodeBlockPlugin,
  createHeadingPlugin,
  createImagePlugin,
  createItalicPlugin,
  createParagraphPlugin,
  createPlugins,
  createSelectOnBackspacePlugin,
  createStrikethroughPlugin,
  createUnderlinePlugin,
  createAlignPlugin,
  createLinkPlugin,
  createListPlugin,
  createTablePlugin,
  createMediaEmbedPlugin,
  ELEMENT_IMAGE,
  ImageToolbarButton,
  MediaEmbedToolbarButton,
  Plate,
  serializeHtml,
  usePlateStore,
  ELEMENT_MEDIA_EMBED,
  ELEMENT_PARAGRAPH,
  ELEMENT_H1,
  ELEMENT_H2,
  ELEMENT_H3,
  ELEMENT_H4,
  ELEMENT_H5,
  ELEMENT_H6,
  PlateFloatingLink,
} from "@udecode/plate";
import { OndemandVideo } from "styled-icons/material-outlined";
import { BasicElementToolbarButtons } from "./components/BasicElementToolbarButtons";
import { BasicMarkToolbarButtons } from "./components/BasicMarkToolbarButtons";
import ChooseMediaDialog from "./components/ChooseMediaDialog";
import { formatHTML } from "./components/formatHTML";
import { MarkBalloonToolbar } from "./components/MarkBallonToolbar";
import { plateUI } from "./components/PlateUi";
import { Toolbar } from "./components/Toolbar";
import { editableProps, MyValue } from "./type";

const plugins = createPlugins<MyValue>(
  [
    createAlignPlugin(),
    createLinkPlugin({
      renderAfterEditable: PlateFloatingLink,
      inject: {
        props: {
          validTypes: [
            ELEMENT_PARAGRAPH,
            ELEMENT_H1,
            ELEMENT_H2,
            ELEMENT_H3,
            ELEMENT_H4,
            ELEMENT_H5,
            ELEMENT_H6,
          ],
        },
      },
    }),
    createListPlugin(),
    createTablePlugin(),
    createImagePlugin(),
    createMediaEmbedPlugin(),
    createParagraphPlugin(),
    createBlockquotePlugin(),
    createHeadingPlugin(),
    createBoldPlugin(),
    createItalicPlugin(),
    createUnderlinePlugin(),
    createStrikethroughPlugin(),
    createCodeBlockPlugin(),
    createSelectOnBackspacePlugin({
      options: { query: { allow: [ELEMENT_IMAGE, ELEMENT_MEDIA_EMBED] } },
    }),
  ],
  {
    components: plateUI,
  }
);

export default ({ data, setDataPost, setContent }) => {
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [variantDialog, setVariantDialog] = useState<"image" | "video">(
    `image`
  );

  const store = usePlateStore();

  function handleChange() {
    const editor = store.get.editor();
    const html = serializeHtml(editor, {
      nodes: editor.children,
    });
    const contentHTML = formatHTML(html);
    setContent(contentHTML);
    setDataPost(editor.children);
  }

  function onHandleToolbarButton(e, variant) {
    e.stopPropagation();
    setOpenDialog(true);
    setVariantDialog(variant);
  }

  function onInsertMedia(value) {
    if (variantDialog === `image`) {
      const text = { text: `` };
      const image = [
        {
          type: `img`,
          url: value,
          children: [text],
        },
        {
          type: `paragraph`,
          children: [text],
        },
      ];
      store.get.editor().insertNode(image);
      return;
    }
  }

  return (
    <div className="p-6 bg-white min-h-[400px]">
      <Toolbar>
        <BasicElementToolbarButtons />
        <BasicMarkToolbarButtons />
        <ImageToolbarButton
          icon={<Image />}
          onMouseDown={(e) => onHandleToolbarButton(e, `image`)}
        />
        <MediaEmbedToolbarButton
          icon={<OndemandVideo />}
          onMouseDown={(e) => onHandleToolbarButton(e, `video`)}
        />
      </Toolbar>

      <Plate
        editableProps={editableProps}
        normalizeInitialValue
        plugins={plugins}
        initialValue={data}
        onChange={handleChange}
      >
        <MarkBalloonToolbar />
      </Plate>

      <ChooseMediaDialog
        isOpen={openDialog}
        onClose={() => setOpenDialog(false)}
        onConfirm={onInsertMedia}
        variant={variantDialog}
      />
    </div>
  );
};
