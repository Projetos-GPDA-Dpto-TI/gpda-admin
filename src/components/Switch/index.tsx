import { Switch as StyledSwitch, SwitchThumb } from "./styles";
import { SwitchProps } from "./types";

const Switch = ({
  handleChange,
  size = `md`,
  variant = `primary`,
}: SwitchProps) => {
  return (
    <StyledSwitch onClick={handleChange} size={size} variant={variant}>
      <SwitchThumb size={size} />
    </StyledSwitch>
  );
};

export default Switch;
