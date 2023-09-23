import React from "react";
import { Flex, Avatar, AvatarImage, AvatarFallback } from "./styles";
import { AvatarProps } from "./type";

const AvatarDemo = ({ size, src, username }: AvatarProps) => {
  const fisrtLetter = username?.charAt(0);

  return (
    <Flex css={{ gap: 20 }}>
      <Avatar size={size}>
        <AvatarImage src={src} alt={username} />
        <AvatarFallback delayMs={0}>{fisrtLetter}</AvatarFallback>
      </Avatar>
    </Flex>
  );
};

export default AvatarDemo;
