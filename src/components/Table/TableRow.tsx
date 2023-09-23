import React from "react";
import { styled } from "@stitches/react";
import { Table, Badge } from "evergreen-ui";

const TableRow = (props) => {
  const selectStatus = (status) => {
    switch (status) {
      case 1:
        return <Badge color="blue">Pendente</Badge>;
      case 2:
        return <Badge color="green">Pago</Badge>;
      case 3:
        return <Badge color="red">Erro</Badge>;
      case 4:
        return <Badge color="yellow">Cancelado</Badge>;
    }
  };

  return (
    <div>
      <Row onClick={props.onClick}>
        {props.values.map((item, idx) => (
          <Table.TextCell key={idx} flexBasis={item.flexBasis}>
            {item.value}
          </Table.TextCell>
        ))}
        {props.status && (
          <Table.TextCell>{selectStatus(props.status)}</Table.TextCell>
        )}
        {props.children ? (
          <Table.Cell flexBasis={props.actionsBasis || 140} key={props.idx}>
            {props.children}
          </Table.Cell>
        ) : (
          <></>
        )}
      </Row>
    </div>
  );
};

export default TableRow;

const Row = styled(Table.Row, {
  paddingTop: `5px`,
  paddingBottom: `5px`,
  cursor: `pointer`,
  "&:hover": {
    backgroundColor: `transparent`,
  },
});
