import { useContext } from "react";
import { AuthContext } from "../Providers/AuthProvider";
import Marquee from "react-fast-marquee";

const Welcome = () => {
    const { user } = useContext(AuthContext);
    const { displayName } = user;
    return (
        <div className="md:w-2/4 mx-auto border-2 border-red-500 font-semibold text-emerald-600 rounded-lg ">
            <Marquee>
                <h2>Welcome to our website "{displayName}"</h2>
            </Marquee>
        </div>
    );
};

export default Welcome;