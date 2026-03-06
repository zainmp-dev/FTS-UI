import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
    const navigate = useNavigate();

    return (
        <div
            className="min-h-screen grid grid-rows-[1fr_auto] items-center py-6"
            style={{
                backgroundColor: "#9a9a9a",
                backgroundImage: `linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.4) 40%, rgba(255,255,255,0.4) 60%, transparent 60%), linear-gradient(-45deg, transparent 40%, rgba(255,255,255,0.4) 40%, rgba(255,255,255,0.4) 60%, transparent 60%)`,
                backgroundSize: "6px 6px",
            }}
        >
            {/* Center wrapper */}
            <div className="flex flex-col items-center justify-center">

                {/* Forgot Password Card */}
                <div
                    className="flex flex-col border-[2px] border-white/50 shadow-[4px_4px_10px_rgba(0,0,0,0.35)] min-h-[300px] w-[700px] rounded-xl overflow-hidden"
                    style={{
                        background: "linear-gradient(180deg, #b8eded 0%, #87dada 100%)",
                    }}
                >
                    {/* Header Section */}
                    <div className="px-8 pt-8 pb-4 border-b-[1px] border-white">
                        <h2 className="text-2xl font-bold text-[#333]">
                            Forgot Password
                        </h2>
                        <p className="text-xs text-[#555] mt-1 italic">
                            Please fill all the texts in the fields.
                        </p>
                    </div>

                    {/* Form Section */}
                    <div className="flex-1 px-12 py-6 flex flex-col justify-center gap-4">

                        {/* Username Row */}
                        <div className="flex items-center">
                            <label className="text-xs font-bold text-right text-[#333] w-[120px] mr-4">
                                Username:<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Your Username"
                                className="flex-1 border border-[#999] bg-white px-2 py-1.5 text-sm focus:outline-none focus:border-[#4a8a8a]"
                            />
                        </div>

                        {/* Email Row */}
                        <div className="flex items-center">
                            <label className="text-xs font-bold text-right text-[#333] w-[120px] mr-4">
                                Your Email:<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                placeholder="Valid Email Address"
                                className="flex-1 border border-[#999] bg-white px-2 py-1.5 text-sm focus:outline-none focus:border-[#4a8a8a]"
                            />
                        </div>

                        {/* Mobile Row */}
                        <div className="flex items-center">
                            <label className="text-xs font-bold text-right text-[#333] w-[120px] mr-4">
                                Mobile Number:
                            </label>
                            <input
                                type="text"
                                placeholder="Mobile Number"
                                className="flex-1 border border-[#999] bg-white px-2 py-1.5 text-sm focus:outline-none focus:border-[#4a8a8a]"
                            />
                        </div>

                        {/* Buttons Row */}
                        <div className="flex justify-center gap-4 mt-6">
                            <button
                                className="text-white text-xs font-bold rounded-lg px-6 py-2.5 shadow-md active:scale-95 transition-transform cursor-pointer"
                                style={{
                                    background: "linear-gradient(to bottom, #4da6e8, #1a72c4)",
                                }}
                            >
                                Generate OTP
                            </button>
                            <button
                                onClick={() => navigate("/")}
                                className="text-white text-xs font-bold rounded-lg px-8 py-2.5 shadow-md active:scale-95 transition-transform cursor-pointer"
                                style={{
                                    background: "linear-gradient(to bottom, #4da6e8, #1a72c4)",
                                }}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>

                {/* Footer Copy */}
                <div className="mt-8 text-center text-white/80">
                    <p className="text-[12px]">
                        Copyright &copy; 2017 United Arab Bank LLC.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
