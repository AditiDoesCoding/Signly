const useAuth = () => {
  const getUser = () => {
    const u = localStorage.getItem('signly-current-user')
    return u ? JSON.parse(u) : null
  }
  const logout = () => {
    localStorage.removeItem('signly-current-user')
    window.location.href = '/login'
  }
  const isLoggedIn = () => !!getUser()
  return { getUser, logout, isLoggedIn }
}
export default useAuth
