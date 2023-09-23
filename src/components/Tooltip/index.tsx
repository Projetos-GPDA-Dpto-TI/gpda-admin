import { ReactNode } from "react";
import * as Styled from "./styles";

type TooltipProps = {
  children: ReactNode;
  content: string | ReactNode;
  isOpen: boolean;
};

const ToolTip = ({ children, content, isOpen }: TooltipProps) => {
  return (
    <div>
      <Styled.Tooltip open={isOpen}>
        <Styled.TooltipTrigger asChild>
          <div>{children}</div>
        </Styled.TooltipTrigger>
        <Styled.StyledContent sideOffset={5} side={`top`}>
          {content}
          <Styled.StyledArrow />
        </Styled.StyledContent>
      </Styled.Tooltip>
    </div>
  );
};
export default ToolTip;
