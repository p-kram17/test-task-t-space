"use client";
import { useState, useEffect } from "react";
import { kyInstance } from "@/shared/lib/ky-instance";
import { useFetchDataStore } from "../../global-only-for-this-page/store/use-fetch-data-store";

export interface Tournament {
  id: string | number;
  title: string;
  image: string;
  description: string;
  participants: number;
  status: "active" | "inactive" | "upcoming";
}

export function useTournaments() {
  const fetchdataTornametnsList = useFetchDataStore(
    (state) => state.fetchdataTornametnsList
  );
  const setFetchDataTournametsList = useFetchDataStore(
    (state) => state.setFetchDataTournametsList
  );

  const [listOfCard, setListOfCards] = useState<Tournament[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await kyInstance.get("tournaments").json<Tournament[]>();
        setListOfCards(data);
        setFetchDataTournametsList(data);
      } catch (err) {
        console.error("Failed to fetch tournaments:", err);
        setError("Failed to load tournaments. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return { listOfCard, isLoading, error, fetchdataTornametnsList };
}
