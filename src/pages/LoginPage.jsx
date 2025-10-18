import { Link } from "react-router-dom"
const LoginPage = () => {
  return (
    <div className="h-screen w-screen flex justify-center items-center">
        <div className="h-[80%] w-[80%] border flex flex-col relative">
            <Link to={'/'}><div className="absolute top-2 right-4">x</div></Link>
            <label htmlFor="username">
                <p>User Name</p>
                <input type="text" id="username" className="border"/>
            </label>
            <label htmlFor="useremail">
                <p>Email</p>
                <input type="email" id="useremail" className="border"/>
            </label>
            <label htmlFor="userpassword">
                <p>Password</p>
                <input type="password" id="userpassword" className="border"/>
            </label>
            <button className="border">Sign Up</button>
        </div>
    </div>
  )
}

export default LoginPage