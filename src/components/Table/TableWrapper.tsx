import { Table } from "evergreen-ui";

export default function TableWrapper({ children }) {
  return <Table className="w-full overflow-auto sm:p-0">{children}</Table>;
}
