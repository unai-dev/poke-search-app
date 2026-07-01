import type { FC } from "react";

interface Props {
  terms: string[];

  onTermClicked: (term: string) => void;
}

export const PreviousTerms: FC<Props> = ({ terms, onTermClicked }) => {
  return (
    <>
      <div className="flex flex-col justify-center items-center mt-5">
        <h2 className="font-bold text-xl">Busquedas previas</h2>
        <ul className="flex flex-row justify-center items-center my-2">
          {terms.map((term) => (
            <li
              className="bg-indigo-500 border border-white rounded-2xl hover:bg-indigo-300 capitalize p-2 m-2 cursor-pointer"
              key={term}
              onClick={() => onTermClicked(term)}
            >
              {term}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
