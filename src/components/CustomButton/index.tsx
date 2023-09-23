import { Button } from "./styles";

const CustomButton = ({ children, onClick = null, type = `submit` }: any) => {
  return (
    <Button onClick={onClick} type={type}>
      {children}
    </Button>
  );
};

export default CustomButton;
