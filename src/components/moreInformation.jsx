import { useParams } from "react-router-dom"
import { useSelector } from "react-redux"

export const MoreInformation = () => {
    const { code } = useParams()
    const recipes = useSelector(state => state.myrecipe.recipes)
    const recipe = recipes.find(r => r.code === code)

    return (
        <div>
            <h2>{recipe.recipeName}</h2>
            <img src={`/img/${recipe.img}`} width="200" />
            <p>{recipe.description}</p>
            <p>כמות מנות: {recipe.servings}</p>
            <p>זמן הכנה: {recipe.prepTime} דקות</p>
            <p>סיווג: {recipe.category}</p>
            <p>דרגת קושי: {recipe.difficulty}</p>
            <p>הוראות הכנה: {recipe.instructions}</p>
            <h3>רכיבים</h3>
            {recipe.ingredients.map((ing, i) => (
                <p key={i}>{ing.name}: {ing.amount}</p>
            ))}
        </div>
    )
}