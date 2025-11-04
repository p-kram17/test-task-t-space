import { ChangeEvent } from "react";
import { useFetchDataStore } from "../../global-only-for-this-page/store/use-fetch-data-store";
import { debounce } from "@/shared/lib/debounce";

const debouncedSetTitle = debounce((value: string) => {
  useFetchDataStore.getState().setTitle(value);
  useFetchDataStore.getState().setApiFetchDataTournamentsList("/tournaments");
  console.log(value);
  console.log(useFetchDataStore.getState().fetchdataTornametnsList);
}, 500);

export const handleChangeWithDebounce = (e: ChangeEvent<HTMLInputElement>) => {
  debouncedSetTitle(e.target.value);
};
