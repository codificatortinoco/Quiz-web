import { createContext, useState } from "react";

type ThemeContextType = {
  color: boolean;
  setColorContext: (color: boolean) => void;
  letter: boolean;
  setLetterContext: (letter: boolean) => void;
};

export const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [colorContext, setColorContext] = useState(false);
  const [letterContext, setLetterContext] = useState(false);

  return (
    <ThemeContext.Provider
      value={{ colorContext, setColorContext, letterContext, setLetterContext }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
