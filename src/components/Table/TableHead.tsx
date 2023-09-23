import React from "react";
import { Table } from "evergreen-ui";

const TableHead = (props) => {
  return (
    <Table.Head
      style={{
        backgroundColor: `#9ca3af`,
        paddingRight: props.right ? props.right : 0,
      }}
    >
      {props.labels.map((item, idx) => (
        <Table.TextHeaderCell flexBasis={item?.flexBasis} key={idx}>
          <div style={{ fontSize: `14px` }}>{item.title}</div>
        </Table.TextHeaderCell>
      ))}
    </Table.Head>
  );
};

export default TableHead;
