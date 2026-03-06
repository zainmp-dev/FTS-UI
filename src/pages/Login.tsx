import { useNavigate } from "react-router-dom";
import uabLogo from "../assets/uab-logo.gif";
import gyreLogo from "../assets/gyre-fx-logo-medium.jpg";
import lockImage from "../assets/loginLock.png";

const Login = () => {
    const navigate = useNavigate();
    return (
        <div
            className="min-h-screen grid grid-rows-[auto_1fr_auto] items-center py-6"
            style={{
                backgroundColor: "#9a9a9a",
                backgroundImage: `linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.4) 40%, rgba(255,255,255,0.4) 60%, transparent 60%), linear-gradient(-45deg, transparent 40%, rgba(255,255,255,0.4) 40%, rgba(255,255,255,0.4) 60%, transparent 60%)`,
                backgroundSize: "6px 6px",
            }}
        >
            {/* Top Logos */}
            <div className="flex items-center justify-center gap-12 mb-6">
                <img src={uabLogo} alt="United Arab Bank" className="h-22" />
                <img src={gyreLogo} alt="Gyre FX" className="h-22" />
            </div>

            {/* Center wrapper */}
            <div className="flex flex-col items-center justify-center">
                {/* Login Card */}
                <div
                    className="flex border-[1px] border-white shadow-[4px_4px_10px_rgba(0,0,0,0.35)] min-h-[400px] w-[700px] items-center justify-center"
                    style={{
                        background: "linear-gradient(180deg, #b8eded 0%, #7ecece 100%)",
                    }}
                >
                    {/* Left Panel — Lock */}
                    <div className="w-[260px] flex items-end justify-center mt-50 pb-6">
                        <img src={lockImage} alt="lock" className="w-[150px]" />
                    </div>

                    {/* Divider */}
                    <div className="w-px bg-black h-[320px] mx-4 p-0.25" />

                    {/* Right Panel — Form */}
                    <div className="flex flex-1 flex-col px-8 py-6">

                        {/* Title */}
                        <h2 className="text-[1.6rem] font-bold text-right text-[#005f5f] mb-7">
                            Welcome to Gyre Fx!
                        </h2>

                        {/* User Name Row */}
                        <div className="flex items-center mb-3">
                            <label className="text-sm text-right text-[#333] w-[90px] mr-2.5">
                                User Name:
                            </label>
                            <input
                                type="text"
                                className="flex-1 border rounded-lg border-[#005f5f] bg-white px-1.5 py-1 text-sm"
                            />
                        </div>

                        {/* Password Row */}
                        <div className="flex items-center mb-5">
                            <label className="text-sm text-right text-[#333] w-[90px] mr-2.5">
                                Password:
                            </label>
                            <input
                                type="password"
                                className="flex-1 border rounded-lg border-[#005f5f] bg-white px-1.5 py-1 text-sm"
                            />
                        </div>

                        {/* Login Button */}
                        <div className="flex justify-center mb-5">
                            <button
                                onClick={() => navigate("/home")}
                                className="text-white text-sm font-bold rounded border border-[#1560a8] px-[22px] py-[5px] cursor-pointer"
                                style={{
                                    background: "linear-gradient(to bottom, #4da6e8, #1a72c4)",
                                }}
                            >
                                Login
                            </button>
                        </div>

                        {/* Forgot Password */}
                        <p className="text-sm text-[#4a8a8a]">
                            <span
                                onClick={() => navigate("/forgot-password")}
                                className="text-[#0044bb] font-bold underline cursor-pointer"
                            >
                                Forgot password?
                            </span>{" "}
                            click here to reset your password.
                        </p>
                    </div>
                </div>
                <div className="mt-6 text-center text-white">
                    <p className="text-xs">Best viewed with resolution 1024 X 768.</p>
                    <p className="text-xs">
                        Copyright &copy; 2017 M2H Infotech LLC. All Rights Reserved.
                    </p>
                </div>
            </div>{/* end center wrapper */}

            {/* Footer */}

        </div>
    );
};

export default Login;