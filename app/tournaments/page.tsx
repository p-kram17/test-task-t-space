"use client";
import { LabelInput } from "@/shared/components/label-input";
import { HeadingsOfTournamentsWrapper } from "@/modules/tournaments-page/heading-of-tournaments-component/heading-of-tournaments-wrapper";
import { Background } from "@/shared/ui/background";
import { ListCardTournamentsWrapper } from "@/modules/tournaments-page/list-card-with-tournamets-components/list-cards-tournament-wrapper";

export default function TounamedtsElement() {
  return (
    <Background>
      <div className="flex flex-col items-center mt-[20px]">
        <HeadingsOfTournamentsWrapper />
        <div className="flex items-center justify-center">
          <ListCardTournamentsWrapper />
        </div>
      </div>
    </Background>
  );
}
