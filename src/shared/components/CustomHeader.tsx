import type { FC } from "react";

interface Props {
  title: string;
  description: string;
}

export const CustomHeader: FC<Props> = ({ title, description }) => {
  return (
    <>
      <div className="flex flex-col justify-center text-center mt-5">
        <h2 className="text-2xl font-semibold ">{title}</h2>
        <p className="text-sm ">{description}</p>
      </div>
    </>
  );
};
