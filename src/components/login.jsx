import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { setCurrentUser } from "../redux/reducers/userReducer"
import { Link } from "react-router-dom"

export const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const users = useSelector(state => state.myuser.users)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogin = () => {
        const found = users.find(u => u.email === email && u.password === password)
        if (found) {
            dispatch(setCurrentUser(found))
            navigate("/myHome")
        } else {
            navigate("/signup")
        }
    }

    return (
        <div>
            <h1>Login</h1>
            <input placeholder="אימייל" value={email} onChange={e => setEmail(e.target.value)} />
            <input placeholder="סיסמה" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            <button onClick={handleLogin}>כניסה</button>
            <p>אין לך חשבון? <Link to="/signup">צרי אותו עכשיו</Link></p>
        </div>
    )
}