import { Pane } from "evergreen-ui";

export default function Loading({ children }) {
  return (
    <Pane
      display="flex"
      alignItems="center"
      justifyContent="center"
      padding="2rem"
      fontSize="1rem"
    >
      {children}
    </Pane>
  );
}
