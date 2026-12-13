import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

export const Favorites = () => {
    const recipes = useSelector(state => state.myrecipe.recipes)
    const currentUser = useSelector(state => state.myuser.currentUser)

    if (!currentUser) {
        return <p>כדי לראות מועדפים צריך להתחבר.</p>
    }

    const favorites = recipes.filter(r => currentUser.favoriteRecipes.includes(r.code))

    return (
        <div>
            <h2>המועדפים שלי</h2>
            {favorites.length === 0 && <p>עוד לא הוספת מועדפים.</p>}
            {favorites.map(r => (
                <div key={r.code}>
                    <h3>{r.recipeName}</h3>
                    <img src={`/img/${r.img}`} width="150" />
                    <p>זמן הכנה: {r.prepTime} דקות</p>
                    <p>דרגת קושי: {r.difficulty}</p>
                    <Link to={`/moreInformation/${r.code}`}>פרטים נוספים</Link>
                </div>
            ))}
        </div>
    )
}