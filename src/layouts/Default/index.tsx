import Header from "@global-components/Header";
import Toast from "@global-components/Toast";
import { Content } from "./styles";

type Props = {
  children: React.ReactElement;
};

export default function Default({ children }: Props) {
  return (
    <div className="flex w-full">
      <div className="flex flex-col w-full h-full min-h-screen bg-background">
        <Header />
        <div className="flex">
          <Content>{children}</Content>
        </div>
      </div>
      <Toast />
    </div>
  );
}
