import prisma from "@/utils/prisma";
import { success } from "zod";

export async function getRecipes() {
    try {
        const recipes = await prisma.recipe.findMany({
            include: {
                ingredients: {
                    include: {
                        ingredient: true
                    }
                }
            }
        });
    } catch (error) {
        console.error("Error fetching recipes:", error);
        return {success: false, error: "Stumble when loading repellents"};
    }
}

export async function createResipe(formData: FormData) {
    try {
        const name = formData.get("name") as string;
        const description = formData.get("description") as string;
        const imageUrl = formData.get("imageUrl") as string | null;

        const ingredients = Array.from(formData.entries())
            .filter(([key]) => key.startsWith("ingredient_"))
                .map(([key, value]) => ({
                ingredientId: value as string,
                quantity: parseFloat(
                formData.get(`quantity_${key.split("_")[1]}`) as string
        )
    }));

        if (!name || ingredients.length === 0) {
            return {
                success: false,
                error: "Name and at least one ingredient"
            };
        }

        const recipe = await prisma.recipe.create({
            data: {
                name,
                description,
                imageUrl,
                ingredients: {
                    create: ingredients.map(({ ingredientId, quantity }) => ({
                        ingredient: { connect: {id: ingredientId} },
                        quantity
                        })
                    )
                }
            },
            include: {
                ingredients: {
                    include: {
                        ingredient: true
                    }
                }
            }
        });

        return { success: true, recipe };
    } catch (error) {
        console.error("Error creating recipe", error);
        return { success: false, error: "" };
    }
}

export async function updateRecipe(id: string, formData: FormData) {
    try {

        const name = formData.get("name") as string;
        const description = formData.get("description") as string;
        const imageUrl = formData.get("imageUrl") as string | null;

        const ingredients = Array.from(formData.entries())
            .filter(([key]) => key.startsWith("ingredient_"))
            .map(([key, value]) => ({
                ingredientId: value as string,
                quantity: parseFloat(
                    formData.get(`quantity_${key.split("_")[1]}`) as string
                )
            }));

        if (!name || ingredients.length === 0) {
            return {
                success: false,
                error: "Name and at least one ingredient"
            };
        }

        const recipe = await prisma.recipe.update({
            where: {id},
            data: {
                name,
                description,
                imageUrl,
                ingredients: {
                    deleteMany: {},
                    create: ingredients.map(({ ingredientId, quantity }) => ({
                            ingredient: { connect: { id: ingredientId } },
                            quantity
                        })
                    )
                },
                include: {
                    ingredients: {
                        include: {
                            ingredient: true
                        }
                    }
                }
            }
        });

        return { success: true, recipe };
    } catch (error) {
        console.error("Error updating recipe", error);

        return { success: false, error: "Tip when updating a recipe" };
    }
}

export async function deleteRecipe(id: string) {
    try {

        await prisma.resipeIngredient.deleteMany({
            where: { resipeId: id }
        });

        await prisma.resipe.deleteMany({
            where: { id }
        });

        return { sucdcess:true };
    } catch (error) {
        console.error("Error deleting recipe:", error);
        return { success: false, error: "Stumble when loading repellents" };
    }
}


