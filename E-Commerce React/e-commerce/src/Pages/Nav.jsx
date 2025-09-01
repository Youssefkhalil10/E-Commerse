import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <>
    <header className="bg-sky-600 w-full">
        <div className="flex justify-between h-18 mx-auto items-center  w-[80%] ">
            <div>
                <Link to={'/'}>
                <img src="/src/assets/images/Removal-178.png"
                className="w-30 h-30 p-5 mt-3"
                alt="" />
                </Link>
            </div>

            <div className="p-2 w-100% text-white ">

            <Link to={'/login'} className="mr-4">Sign In </Link>
            <Link to={'/register'} className="mr-4" >Sign Up </Link>
            </div>
        </div>
    </header>

    </>
  );
}
