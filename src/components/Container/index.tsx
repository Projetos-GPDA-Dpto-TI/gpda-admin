import { ContainerProps } from "./types";

const Container = ({
  title,
  labelButton,
  handleButton,
  children,
}: ContainerProps) => {
  return (
    <div className="m-8">
      <div className="flex items-center justify-between w-full">
        <h1 className="text-3xl font-semibold text-white">{title}</h1>
        {labelButton?.length > 0 && (
          <button
            onClick={handleButton}
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 mr-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
          >
            {labelButton}
          </button>
        )}
      </div>
      <div className="py-2 mt-2 rounded">{children}</div>
    </div>
  );
};

export default Container;
