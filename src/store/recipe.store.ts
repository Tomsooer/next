import {IRecipe} from "@/types/recipe";
import {create} from "zustand";
import {getRecipes} from "@/actions/resipe";

interface IActionResult {
    success: boolean;
    recipe?: IRecipe;
    error?: string;
}

interface IRecipeState {
    recipes: IRecipe;
    isLoading: boolean;
    error: string | null;
    loadRecipes: () => Promise<void>;
    addRecipes: (formData: FormData) => Promise<IActionResult>;
    updateRecipe: (id: string, formData: FormData) => Promise<IActionResult>;
    removeRecipe: (id: string) => Promise<void>;
}

export const useRecipeStore = create<IRecipeState>((set) => ({
    recipes: [],
    isLoading: false,
    error: null,
    loadRecipes: async () => {
        set({isLoading: true, error: null});
        try {
            const result = await getRecipes();
            if (result.success) {
                set({recipes: [...state.recipes, result.recipe],
                    isLoading: false
                }));
            return { success: true, recipe: result.recipe };}
          } else {
                 set({error: result.error, isLoading: false});
                return { success: false, error: result };
            }
        } catch (error) {
            console.log("error", error);
            set({error: "Failed to load recipes", isLoading: false});
            return {success: false, error: "Hint when adding a recipe"};
        }
    }

}));
