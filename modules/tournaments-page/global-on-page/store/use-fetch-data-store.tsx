import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { Tournament } from "../../list-card-with-tournamets-components/hook/use-torunamets";
import { kyInstance } from "@/shared/lib/ky-instance";

export interface IUseFetchDataStore {
  title: string | null;
  fetchdataTornametnsList: Tournament[];
  setTitle: (title: string | null) => void;
  setApiFetchDataTournamentsList: (endpoint: string) => Promise<void>;
  setFetchDataTournametsList: (data: Tournament[]) => void;
}

export const useFetchDataStore = create<IUseFetchDataStore>()(
  devtools(
    (set, get) => ({
      title: null,
      fetchdataTornametnsList: [],

      setTitle: (title: string | null) => set({ title }),

      setFetchDataTournametsList: (data: Tournament[]) =>
        set({ fetchdataTornametnsList: data }),

      setApiFetchDataTournamentsList: async (endpoint: string) => {
        try {

          const cleanEndpoint = endpoint.startsWith("/")
            ? endpoint.slice(1)
            : endpoint;
          const queryTitle = get().title ?? "";

          const data = await kyInstance
            .get(`${cleanEndpoint}?title=${encodeURIComponent(queryTitle)}`)
            .json<Tournament[]>();

          console.log(data);
          set({ fetchdataTornametnsList: data });
        } catch (err) {
          console.error("Failed to fetch tournaments:", err);
        }
      },
    }),
    { name: "fetch-data-store" }
  )
);
