import { useSelector, useDispatch } from "react-redux"
import { Link } from "react-router-dom"
import { addFavorite } from "../redux/reducers/userReducer"
import { deleteRecipe } from "../redux/reducers/recipeReducer"

export const HomePage = () => {
    const recipes = useSelector(state => state.myrecipe.recipes)
    const currentUser = useSelector(state => state.myuser.currentUser)
    const dispatch = useDispatch()

    return (
        <div>
            <h1>כל המתכונים</h1>
            {recipes.map(r => (
                <div key={r.code}>
                    <h3>{r.recipeName}</h3>
                    <img src={`/img/${r.img}`} width="150" />
                    <p>זמן הכנה: {r.prepTime} דקות</p>
                    <p>דרגת קושי: {r.difficulty}</p>

                    {currentUser &&
                        <button onClick={() => dispatch(addFavorite(r.code))}>הוספה למועדפים</button>}

                    {currentUser && (currentUser.admin || currentUser.code === r.userCode) &&
                        <button onClick={() => dispatch(deleteRecipe(r.code))}>מחיקה</button>}

                    {currentUser && currentUser.code === r.userCode &&
                        <Link to={`/editRecipe/${r.code}`}>עדכון</Link>}

                    <Link to={`/moreInformation/${r.code}`}>פרטים נוספים</Link>
                </div>
            ))}
        </div>
    )
}