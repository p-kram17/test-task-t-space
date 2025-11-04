import { Switch } from "@/shared/shad-cn/ui/switch";
import { LabelInput } from "@/shared/components/label-input";
import { Search } from "lucide-react";
import { useThemeStore } from "@/shared/store/use-theme-store";
import { handleChangeWithDebounce } from "./handlers/handle-change-with-debounce";
import { HeaderOfTournaments } from "./css-in-js/header-of-tournaments-css";
import { SearchWrapperTournaments } from "./css-in-js/search-wrapper-tournaments";
import { cn } from "@/shared/lib/utils";

export function HeadingsOfTournamentsWrapper() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  return (
    <>
      <HeaderOfTournaments>
        <p
          className={cn("font-semibold text-[clamp(14px,2vw,20px)] text-gray-800 dark:text-white", theme === "dark" ? "text-white" : "text-gray-800")}
        >
          Tournament Title
        </p>
        <Switch
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="hover:scale-105 transition-transform"
        />
      </HeaderOfTournaments>

      <SearchWrapperTournaments>
        <LabelInput
          placeholder="Search tournaments"
          id="tournaments-list"
          InputClassName="w-full pl-10 pr-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          label="tournaments-list"
          onChange={handleChangeWithDebounce}
        >
          <Search className="absolute left-[2px] top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-300" />
        </LabelInput>
      </SearchWrapperTournaments>
    </>
  );
}
