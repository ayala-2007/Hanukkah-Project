import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router-dom"
import { addRecipe, updateRecipe } from "../redux/reducers/recipeReducer"
import { IngredientForm } from "./ingredientForm"

export const AddRecipe = () => {
    const { code } = useParams()
    const recipes = useSelector(state => state.myrecipe.recipes)
    const currentUser = useSelector(state => state.myuser.currentUser)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const existing = code ? recipes.find(r => r.code === code) : null

    const [recipeName, setRecipeName] = useState(existing ? existing.recipeName : "")
    const [description, setDescription] = useState(existing ? existing.description : "")
    const [img, setImg] = useState(existing ? existing.img : "")
    const [servings, setServings] = useState(existing ? existing.servings : "")
    const [prepTime, setPrepTime] = useState(existing ? existing.prepTime : "")
    const [category, setCategory] = useState(existing ? existing.category : "")
    const [difficulty, setDifficulty] = useState(existing ? existing.difficulty : "")
    const [instructions, setInstructions] = useState(existing ? existing.instructions : "")
    const [ingredients, setIngredients] = useState(
        existing ? existing.ingredients.map(i => ({ name: i.name, amount: i.amount })) : []
    )

    const addIngredient = () => {
        setIngredients([...ingredients, { name: "", amount: "" }])
    }

    const updateIngredient = (index, field, value) => {
        const copy = [...ingredients]
        copy[index] = { ...copy[index], [field]: value }
        setIngredients(copy)
    }

    const handleSave = () => {
        const maxCode = Math.max(0, ...recipes.map(r => Number(r.code)))
        const newRecipe = {
            code: existing ? existing.code : String(maxCode + 1),
            recipeName: recipeName,
            description: description,
            img: img,
            servings: servings,
            prepTime: Number(prepTime),
            category: category,
            difficulty: Number(difficulty),
            instructions: instructions,
            ingredients: ingredients.map(ing => ({ name: ing.name, amount: Number(ing.amount) })),
            userCode: existing ? existing.userCode : currentUser.code
        }
        if (existing) {
            dispatch(updateRecipe(newRecipe))
        } else {
            dispatch(addRecipe(newRecipe))
        }
        navigate("/myHome")
    }

    if (!currentUser) {
        return <p>כדי להוסיף מתכון צריך להתחבר.</p>
    }
    if (code && !existing) {
        return <p>המתכון לא נמצא.</p>
    }
    if (existing && existing.userCode !== currentUser.code) {
        return <p>אפשר לעדכן רק מתכונים שהוספת בעצמך.</p>
    }

    return (
        <div>
            <h2>{existing ? "עדכון מתכון" : "הוספת מתכון"}</h2>
            <input placeholder="שם המתכון" value={recipeName} onChange={e => setRecipeName(e.target.value)} />
            <input placeholder="תיאור" value={description} onChange={e => setDescription(e.target.value)} />
            <input placeholder="שם קובץ תמונה, למשל hello.jpg" value={img} onChange={e => setImg(e.target.value)} />
            <input placeholder="כמות מנות" value={servings} onChange={e => setServings(e.target.value)} />
            <input type="number" placeholder="זמן הכנה בדקות" value={prepTime} onChange={e => setPrepTime(e.target.value)} />
            <select value={category} onChange={e => setCategory(e.target.value)}>
                <option value="">סיווג</option>
                <option value="בשרי">בשרי</option>
                <option value="חלבי">חלבי</option>
                <option value="פרווה">פרווה</option>
            </select>
            <input type="number" min="1" max="10" placeholder="דרגת קושי (1 עד 10)" value={difficulty} onChange={e => setDifficulty(e.target.value)} />
            <textarea placeholder="הוראות הכנה" value={instructions} onChange={e => setInstructions(e.target.value)} />

            <h3>רכיבים</h3>
            {ingredients.map((ing, i) => (
                <IngredientForm key={i} ingredient={ing} index={i} onChange={updateIngredient} />
            ))}
            <button onClick={addIngredient}>רכיב נוסף</button>

            <button onClick={handleSave}>{existing ? "שמירה" : "הוספה"}</button>
        </div>
    )
}