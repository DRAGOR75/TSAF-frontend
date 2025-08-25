/** @format */

import React, { createContext, useContext, useState, ReactNode } from "react";

interface AthleteContextType {
  personalInfo: any[];

  setPersonalInfo: (data: any[]) => void;
}

const AthleteContext = createContext<AthleteContextType | undefined>(undefined);

export const AthleteProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [personalInfo, setPersonalInfo] = useState<any[]>([]);

  return (
    <AthleteContext.Provider value={{ personalInfo, setPersonalInfo }}>
      {children}
    </AthleteContext.Provider>
  );
};

export const useAthleteContext = () => {
  const context = useContext(AthleteContext);
  if (!context) {
    throw new Error("useAthleteContext must be used within an AthleteProvider");
  }
  return context;
};
