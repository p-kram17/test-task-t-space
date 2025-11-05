"use client";
import { useState } from "react";
import { ElementOfListTournaments } from "./components/element-of-list";
import { Skeleton } from "@/shared/shad-cn/ui/skeleton";
import { useTournaments } from "./hook/use-torunamets";
import { Container } from "./css-in-js/container";
import { TournamentModal } from "@/shared/widget/dialog/dialog";
import { Tournament } from "./hook/use-torunamets";

export function ListCardTournamentsWrapper() {
  const { fetchdataTornametnsList, isLoading, error } = useTournaments();

  const [selectedTournament, setSelectedTournament] = useState<null | Tournament>(null);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 w-full p-4 md:p-6">
        {[...Array(6)].map((_, i) => (
          <Skeleton
            key={i}
            className="h-24 w-full rounded-xl animate-pulse bg-gray-200 dark:bg-gray-700"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 md:p-6 text-red-500 text-center font-medium">
        {error}
      </div>
    );
  }

  if (fetchdataTornametnsList.length === 0) {
    return (
      <div className="p-4 md:p-6 text-gray-500 dark:text-gray-400 text-center">
        No tournaments available
      </div>
    );
  }

  return (
    <>
      <Container>
        {fetchdataTornametnsList.map((item) => (
          <div
            key={item.id}
            className="cursor-pointer transition-transform hover:scale-105 hover:shadow-lg rounded-xl"
            onClick={() => setSelectedTournament(item)} // відкриває модалку
          >
            <ElementOfListTournaments
              imageUrl={item.image}
              nameOFTournament={item.title}
              alt={item.title}
            />
          </div>
        ))}
      </Container>


      {selectedTournament && (
        <TournamentModal
          tournament={selectedTournament}
          onClose={() => setSelectedTournament(null)}
        />
      )}
    </>
  );
}
