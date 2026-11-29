import { Link } from 'react-router-dom'

export const Menu = () => {
    return (
        <div>
            <li><Link to="/myHome">Home</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">SignUp</Link></li>
            <li><Link to="/addRecipe">Add Recipe</Link></li>
        </div>
    )
}