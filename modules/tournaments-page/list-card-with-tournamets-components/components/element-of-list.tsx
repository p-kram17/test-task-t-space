import { cn } from "@/shared/lib/utils";

export interface IElementOfListTournaments {
  imageUrl: string;
  nameOFTournament: string;
  alt: string;
  className?: string;
}

export function ElementOfListTournaments({
  imageUrl,
  nameOFTournament,
  alt,
  className
}: IElementOfListTournaments) {
  return (
    <div
      className={cn(
        "w-[60vw] flex items-center gap-6 p-4 rounded-2xl bg-white dark:bg-gray-900 shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer",
        className
      )}
    >
      <img
        className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
        src={imageUrl}
        alt={alt}
      />
      <p className="text-[clamp(16px,2vw,22px)] font-semibold text-gray-900 dark:text-gray-100">
        {nameOFTournament}
      </p>
    </div>
  );
}
