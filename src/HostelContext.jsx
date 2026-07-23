import { createContext, useContext, useState } from "react";

const HostelContext = createContext(null);

export function HostelProvider({ children }) {
  const [hostel, setHostel] = useState("boys"); // "boys" | "girls"
  return (
    <HostelContext.Provider value={{ hostel, setHostel }}>
      {children}
    </HostelContext.Provider>
  );
}

export function useHostel() {
  const ctx = useContext(HostelContext);
  if (!ctx) throw new Error("useHostel must be used within a HostelProvider");
  return ctx;
}