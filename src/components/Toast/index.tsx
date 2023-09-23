import { green, red } from "@radix-ui/colors";
import { ErrorCircle } from "@styled-icons/fluentui-system-filled";
import { CheckCircle } from "@styled-icons/heroicons-solid";
import { useToast } from "@global-stores/useToast";
import {
  ToastProvider,
  Button,
  StyledToast,
  ToastTitle,
  ToastDescription,
  ToastAction,
  ToastViewport,
} from "./styles";

const Toast = () => {
  const isToastShow = useToast((state) => state.showToast);
  const info = useToast((state) => state.info);
  const setIsToastShown = useToast((state) => state.setToast);

  return (
    <ToastProvider duration={4000} swipeDirection={info.swipeDirection}>
      <StyledToast
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        positions={info.positions}
        open={isToastShow}
        onOpenChange={setIsToastShown}
      >
        <div className="flex flex-col ">
          <div className="flex items-center gap-2">
            {info?.title === `success` ? (
              <CheckCircle color={green.green11} size={20} />
            ) : (
              <ErrorCircle color={red.red11} size={20} />
            )}
            <ToastTitle>{info?.title}</ToastTitle>
          </div>
          <ToastDescription asChild>
            <span>{info?.message}</span>
          </ToastDescription>
        </div>
        <ToastAction asChild altText="close message">
          {/* // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore */}
          <Button variant={info?.title}>Close</Button>
        </ToastAction>
      </StyledToast>
      {/* // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore */}
      <ToastViewport positions={info.positions} />
    </ToastProvider>
  );
};

export default Toast;
