import { createContext, useContext } from "react";
import ActivityStore from "./ActivityStore";

interface Store {
  ActivityStore: ActivityStore;
}

export const store: Store = {
  ActivityStore: new ActivityStore(),
};

export const StoreContext = createContext(store);

export function UseStore() {
  return useContext(StoreContext);
}
