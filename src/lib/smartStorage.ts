import { parseISO, isValid } from "date-fns";

export const smartStorage = {
  getItem: (name: string) => {
    const str = localStorage.getItem(name);
    if (!str) return null;

    return JSON.parse(str, (key, value) => {
      // Use date-fns to check if the string is a valid ISO date
      if (typeof value === "string") {
        const date = parseISO(value);
        if (isValid(date)) return date;
      }
      return value;
    });
  },

  setItem: (name: string, value: any) => {
    localStorage.setItem(name, JSON.stringify(value));
  },
  removeItem: (name: string) => localStorage.removeItem(name),
};

// This function was made to be used with Zustand's persist middleware - transposing Date to string and back again on the save and lading of the stores from the local storage (which only supports strings).
export default smartStorage;
