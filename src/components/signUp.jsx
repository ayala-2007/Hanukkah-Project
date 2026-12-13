import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { addUser, setCurrentUser } from "../redux/reducers/userReducer"

export const SignUp = () => {
    const [userName, setUserName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const users = useSelector(state => state.myuser.users)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleSignUp = () => {
    const newUser = {
        code: String(users.length + 1),
        userName: userName,
        email: email,
        password: password,
        favoriteRecipes: [],
        admin: false
    }
    dispatch(addUser(newUser))
    dispatch(setCurrentUser(newUser))
    navigate("/myHome")
}
    return (
        <div>
            <h2>הרשמה</h2>
            <input placeholder="שם משתמשת" value={userName} onChange={e => setUserName(e.target.value)} />
            <input placeholder="אימייל" value={email} onChange={e => setEmail(e.target.value)} />
            <input placeholder="סיסמה" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            <button onClick={handleSignUp}>הרשמה</button>
        </div>
    )
}