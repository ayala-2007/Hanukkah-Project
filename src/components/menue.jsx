import { Link } from "react-router-dom"
import { useSelector } from "react-redux"

export const Menu = () => {
    const currentUser = useSelector(state => state.myuser.currentUser)

    return (
        <ul>
            <li><Link to="/myHome">Home</Link></li>
            {!currentUser && <li><Link to="/login">Login</Link></li>}
            {!currentUser && <li><Link to="/signup">SignUp</Link></li>}
            {currentUser && <li><Link to="/addRecipe">Add Recipe</Link></li>}
            {currentUser && <li><Link to="/favorites">מועדפים שלי</Link></li>}
            {currentUser && <li>שלום, {currentUser.userName}</li>}
        </ul>
    )
}