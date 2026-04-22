// src/pages/Auth/LogOut.jsx
const LogOut = () => {
    return localStorage.removeItem("token")
}
export default LogOut