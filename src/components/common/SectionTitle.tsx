import type { ReactNode } from "react";

type SectionTitleProps = {
<<<<<<< HEAD
 children: ReactNode;
};

function SectionTitle({ children }: SectionTitleProps) {
 return (
  <h3 className="text-headline-md font-normal [&_strong]:font-extrabold">
   {children}
  </h3>
 );
=======
  children: ReactNode;
};

function SectionTitle({ children }: SectionTitleProps) {
  return (
    <h3 className="text-headline-md font-normal [&_strong]:font-extrabold">
      {children}
    </h3>
  );
>>>>>>> c66c50137aa204cb2212175136358179824fc384
}

export default SectionTitle;
