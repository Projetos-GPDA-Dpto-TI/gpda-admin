import { CodeBlock } from "@styled-icons/boxicons-regular/CodeBlock";
import { BorderAll } from "@styled-icons/material/BorderAll";
import { BorderBottom } from "@styled-icons/material/BorderBottom";
import { BorderClear } from "@styled-icons/material/BorderClear";
import { BorderLeft } from "@styled-icons/material/BorderLeft";
import { BorderRight } from "@styled-icons/material/BorderRight";
import { BorderTop } from "@styled-icons/material/BorderTop";
import { FormatAlignCenter } from "@styled-icons/material/FormatAlignCenter";
import { FormatAlignJustify } from "@styled-icons/material/FormatAlignJustify";
import { FormatAlignLeft } from "@styled-icons/material/FormatAlignLeft";
import { FormatAlignRight } from "@styled-icons/material/FormatAlignRight";
import { FormatListBulleted } from "@styled-icons/material/FormatListBulleted";
import { FormatListNumbered } from "@styled-icons/material/FormatListNumbered";
import { FormatQuote } from "@styled-icons/material/FormatQuote";
import { Link } from "@styled-icons/material/Link";
import { Looks3 } from "@styled-icons/material/Looks3";
import { Looks4 } from "@styled-icons/material/Looks4";
import { Looks5 } from "@styled-icons/material/Looks5";
import { Looks6 } from "@styled-icons/material/Looks6";
import { LooksOne } from "@styled-icons/material/LooksOne";
import { LooksTwo } from "@styled-icons/material/LooksTwo";
import {
  BlockToolbarButton,
  CodeBlockToolbarButton,
  ELEMENT_BLOCKQUOTE,
  ELEMENT_CODE_BLOCK,
  ELEMENT_H1,
  ELEMENT_H2,
  ELEMENT_H3,
  ELEMENT_H4,
  ELEMENT_H5,
  ELEMENT_H6,
  getPluginType,
  deleteColumn,
  deleteRow,
  deleteTable,
  insertTable,
  insertTableColumn,
  insertTableRow,
  TableToolbarButton,
  ListToolbarButton,
  ELEMENT_UL,
  ELEMENT_OL,
  AlignToolbarButton,
  LinkToolbarButton,
} from "@udecode/plate";
import { useMyPlateEditorRef } from "../type";

export const BasicElementToolbarButtons = () => {
  const editor = useMyPlateEditorRef();

  return (
    <>
      <BlockToolbarButton
        type={getPluginType(editor, ELEMENT_H1)}
        icon={<LooksOne />}
      />
      <BlockToolbarButton
        type={getPluginType(editor, ELEMENT_H2)}
        icon={<LooksTwo />}
      />
      <BlockToolbarButton
        type={getPluginType(editor, ELEMENT_H3)}
        icon={<Looks3 />}
      />
      <BlockToolbarButton
        type={getPluginType(editor, ELEMENT_H4)}
        icon={<Looks4 />}
      />
      <BlockToolbarButton
        type={getPluginType(editor, ELEMENT_H5)}
        icon={<Looks5 />}
      />
      <BlockToolbarButton
        type={getPluginType(editor, ELEMENT_H6)}
        icon={<Looks6 />}
      />
      <BlockToolbarButton
        type={getPluginType(editor, ELEMENT_BLOCKQUOTE)}
        icon={<FormatQuote />}
      />
      <CodeBlockToolbarButton
        type={getPluginType(editor, ELEMENT_CODE_BLOCK)}
        icon={<CodeBlock />}
      />
      <TableToolbarButton icon={<BorderAll />} transform={insertTable} />
      <TableToolbarButton icon={<BorderClear />} transform={deleteTable} />
      <TableToolbarButton icon={<BorderBottom />} transform={insertTableRow} />
      <TableToolbarButton icon={<BorderTop />} transform={deleteRow} />
      <TableToolbarButton icon={<BorderLeft />} transform={insertTableColumn} />
      <TableToolbarButton icon={<BorderRight />} transform={deleteColumn} />
      <ListToolbarButton
        type={getPluginType(editor, ELEMENT_UL)}
        icon={<FormatListBulleted />}
      />
      <ListToolbarButton
        type={getPluginType(editor, ELEMENT_OL)}
        icon={<FormatListNumbered />}
      />
      <AlignToolbarButton value="left" icon={<FormatAlignLeft />} />
      <AlignToolbarButton value="center" icon={<FormatAlignCenter />} />
      <AlignToolbarButton value="right" icon={<FormatAlignRight />} />
      <AlignToolbarButton value="justify" icon={<FormatAlignJustify />} />
      <LinkToolbarButton icon={<Link />} />
    </>
  );
};
