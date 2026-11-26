import {useIngredientStore} from "@/schema/store/ingredient";
import {useAuthStore} from "@/schema/store/auth.store";
import React from "react";

const Ingredientstable = () => {
    const { ingredients, removeIngredient, isLoading } = useIngredientStore()
    const { isAuth } = useAuthStore();

    return (
        <Table
        aria-label="Ingredient list"
        classNames={{
            wrapper: "mt-4",
            table: "w-full",
            th: "text-black",
            td: "text-black"
        }}
        >

            <TableHeader>
                <TableColumn>Name</TableColumn>
                <TableColumn>Category</TableColumn>
                <TableColumn>Food change</TableColumn>
                <TableColumn>Unit price</TableColumn>
                <TableColumn>Description</TableColumn>
                <TableColumn>Action</TableColumn>
            </TableHeader>
            <TableBody>
                {ingredients.map((ingredient) => (

                    <TableRow key={ingredient.id}>
                        <TableCell>{ingrent.name}</TableCell>
                        <TableCell>{getCateroryLabel(ingrent.category)}</TableCell>
                        <TableCell>{getUnitLabel(ingredient.unit)}</TableCell>
                        <TableCell>
                            {ingredient.pricePerUnit !== null
                            ? `${ingredient.pricePerUnit} ₴`
                            : "-"}
                        </TableCell>
                        <TableCell>{ingredient.deskription || "-"</TableCell>

                            <TableCell>
                            <Button
                            color="danger"
                            size="sm"
                            onPress= {() => handleDelete(ingredient.id)}
                            >
                            Delete
                            </Button>
                            </TableCell>


                    </TableRow>

                ))}

            </TableBody>
        </Table>
    )
}

export default Ingredientstable;
