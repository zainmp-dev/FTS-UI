import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LabelList, Cell } from 'recharts';
import FileCountChart from '../components/FileCount Chart';
import FileCountBySourceChart from '../components/FileCountBySourceChart';
import FileStatusTable from '../components/FileStatusTable';

const dataCountBySource = [
    { name: '2014-1', val: 194 },
    { name: '2014-2', val: 15 },
    { name: ' ', val: 0 },
    { name: '  ', val: 0 },
    { name: '   ', val: 0 },
    { name: '    ', val: 0 },
    { name: '2014-7', val: 25 },
    { name: '2014-8', val: 1 },
    { name: '2014-9', val: 19 },
    { name: '2014-10', val: 8 },
    { name: '2013-11', val: 41 },
    { name: '2013-12', val: 333 },
];

const Chart2Label = (props: any) => {
    const { x, y, width, value } = props;
    return <text x={x + width / 2} y={y - 2} fill="#666" fontSize={9} textAnchor="middle">{value}</text>;
};

type MenuItem = {
    text?: string;
    color?: string;
    divider?: boolean;
};

const ftsMenuItems: MenuItem[] = [
    { text: "File Browser", color: "#d6c138" },
    { text: "Archived File Browser", color: "#61a052" },
    { text: "Reports", color: "#8ab4f8" },
    { divider: true },
    { text: "Institutional Transfer", color: "#a8a8a8" },
    { text: "Customer Credit Transfer", color: "#8ab4f8" },
    { text: "Standing Instructions", color: "#d6c138" },
    { text: "Cover Institutional Transfer", color: "#a8a8a8" },
    { text: "Customer Statement of Account", color: "#efd688" },
    { text: "CB10X WSI Request", color: "#548be8" },
    { text: "CB10X NPSS Request", color: "#548be8" },
    { text: "FTS Interface Request", color: "#8ab4f8" },
    { text: "CB10X Disbursement", color: "#61a052" },
    { divider: true },
    { text: "CB20X Disbursement", color: "#61a052" },
    { divider: true },
    { text: "CB2C2 Disbursement", color: "#61a052" },
    { divider: true },
    { text: "Embargo10X", color: "#e35e5e" },
    { text: "Embargo20X", color: "#e35e5e" },
    { text: "Import From Excel", color: "#5ea55a" },
    { text: "Send Message", color: "#f8cf52" },
    { text: "Send 299 Message", color: "#f8cf52" },
    { text: "File Upload", color: "#8ab4f8" },
    { text: "CAD File Upload", color: "#8ab4f8" },
    { text: "Card Transcation Upload", color: "#8ab4f8" }
];

const reportsMenuItems = [
    { text: "Reports Gallery", color: "#b0b0b0" },
    { divider: true },
    { text: "FTP Status Log", color: "#666666" },
    { text: "Event Log", color: "#cccccc" },
    { text: "Audit Log Report", color: "#cc0000" },
    { text: "SI Audit Log Report", color: "#999999" },
    { text: "JMS Info", color: "#e080b0" },
    { text: "Reconciliation", color: "#90b090" },
    { text: "Balance Of Payments", color: "#d0be8a" }
];

const systemMenuItems = [
    { text: "Users", color: "#88aa88" },
    { text: "User Workflow", color: "#cc8888" },
    { text: "User Roles", color: "#aa88aa" },
    { text: "Queue Assignment", color: "#cc8888" },
    { divider: true },
    { text: "Preferences", color: "#888888" },
    { text: "List of Values", color: "#88aabb" },
    { text: "Charges Configuration", color: "#88cc88" },
    { text: "Mail Templates", color: "#dddd99" },
    { text: "Event Alert Mails", color: "#eeee66" },
    { text: "Remarks Template", color: "#cccccc" },
    { divider: true },
    { text: "SFTP Cutoff Time", color: "#aaaacc" },
    { divider: true },
    { text: "System Info", color: "#88aabb" }
];

const settingsMenuItems = [
    { text: "Change Password", color: "#888888" },
    { text: "Event Email User Subscription", color: "#88cc88" }
];

type NavMenu = {
    name: string;
    items: MenuItem[];
    width: string;
};

const navMenus: NavMenu[] = [
    { name: "FTS", items: ftsMenuItems, width: "w-[240px]" },
    { name: "Reports", items: reportsMenuItems, width: "w-[200px]" },
    { name: "System", items: systemMenuItems, width: "w-[220px]" },
    { name: "Settings", items: settingsMenuItems, width: "w-[240px]" }
];

const Home = () => {
    return (
        <>
            <div
                className="min-h-screen py-8 flex flex-col items-center text-[12px] font-sans text-black"
                style={{
                    backgroundColor: "#9a9a9a",
                    backgroundImage: `linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.4) 40%, rgba(255,255,255,0.4) 60%, transparent 60%), linear-gradient(-45deg, transparent 40%, rgba(255,255,255,0.4) 40%, rgba(255,255,255,0.4) 60%, transparent 60%)`,
                    backgroundSize: "6px 6px",
                }}
            >
                {/* Main Application Container */}
                <div className="bg-white w-[1200px] shadow-[0_10px_30px_rgba(0,0,0,0.4)] border border-gray-400 h-max flex flex-col relative">

                    {/* Navbar */}
                    <div
                        className="flex justify-between items-center px-4 h-8 border-b border-[#a0c4db]"
                        style={{ background: "linear-gradient(to bottom, #dbeffc, #a1d1f0)" }}
                    >
                        <div className="flex gap-2 text-[#003366] font-semibold items-center">
                            <span className="cursor-pointer hover:underline px-1 py-0.5">Home</span>

                            {navMenus.map((menu, menuIdx) => (
                                <div key={menuIdx} className="relative group cursor-default">
                                    <div className="cursor-pointer px-1.5 py-0.5 border border-transparent group-hover:bg-white group-hover:border-[#a0c4db] transition-colors rounded-t-sm">
                                        {menu.name} <span className="text-[9px]">▼</span>
                                    </div>
                                    <div className={`absolute top-[100%] left-0 hidden group-hover:block bg-[#f9fafd] border border-[#a0c4db] shadow-[3px_3px_5px_rgba(0,0,0,0.25)] ${menu.width} z-50 py-1`}>
                                        <div className="absolute top-0 bottom-0 left-[26px] w-[1px] bg-[#d0e0ec]" />
                                        {menu.items.map((item, idx) => item.divider ? (
                                            <div key={idx} className="h-[1px] bg-[#d0e0ec] my-1 ml-[28px] mr-1" />
                                        ) : (
                                            <div key={idx} className="flex items-center px-1 py-[3px] hover:bg-[#ebf4fb] hover:border-[#a0c4db] border border-transparent mx-1 cursor-pointer transition-colors">
                                                <div className="w-[20px] h-[16px] flex items-center justify-center shrink-0">
                                                    {item.color && (
                                                        <div
                                                            className="w-[10px] h-[10px] shadow-sm border border-gray-400"
                                                            style={{ backgroundColor: item.color }}
                                                        />
                                                    )}
                                                </div>
                                                <span className="ml-[6px] text-[#222] font-normal text-[11px] leading-tight">
                                                    {item.text}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="text-[#005599]">
                            Welcome, admin (Admin) | <span className="cursor-pointer hover:underline text-[#003366]">Sign out</span>
                        </div>
                    </div>

                    {/* Banner / Header Image Space */}
                    <div
                        className="h-14 border-b border-gray-400 flex items-center p-1"
                        style={{ background: "linear-gradient(to bottom, #cfd8dc, #b0bec5)", backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0,0,0,0.05) 1px, rgba(0,0,0,0.05) 2px)" }}
                    >
                        <div className="w-6 h-6 border border-gray-500 bg-white ml-2 flex items-center justify-center opacity-50">
                            <span className="text-[10px]">image</span>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="p-4">

                        {/* Orange Action Bar */}
                        <div className="mx-2 my-2 h-10 flex items-center px-4 rounded-sm border border-[#d66b00] shadow-sm" style={{ background: "linear-gradient(to bottom, #f59e0b, #d97706)" }}>
                            <div className="flex gap-4">
                                {['Pending Files (303)', 'Queries (7)', 'Refund Request Files (5)'].map((btnText, i) => (
                                    <button
                                        key={i}
                                        className="px-5 py-0.5 rounded-sm text-[#443311] font-bold text-[11px] border border-[#d49900] shadow-sm bg-white/20 hover:bg-white/30"
                                        style={{ background: "linear-gradient(to bottom, #ffed4a33, #ffed4a66)" }}
                                    >
                                        {btnText}
                                    </button>
                                ))}
                            </div>
                            <div className="ml-auto">
                                <button
                                    className="px-4 py-0.5 rounded-sm text-[#333] font-bold text-[11px] border border-[#999] flex items-center gap-2 bg-gray-200"
                                    style={{ background: "linear-gradient(to bottom, #ffffff, #cccccc)" }}
                                >
                                    <div className="w-4 h-4 bg-red-600 rounded-full border border-gray-400 shadow-[inset_1px_1px_2px_rgba(255,255,255,0.7)]" />
                                    FTP Error
                                </button>
                            </div>
                        </div>

                        {/* Main Content Layout */}
                        <div className="flex gap-2 p-2 items-start">
                            {/* Left Column - Charts */}
                            <div className="w-[500px] flex flex-col gap-8">

                                <FileCountChart />

                                {/* Chart 2 */}
                                <FileCountBySourceChart />
                            </div>

                            {/* Right Column - Status Today Table */}
                            <FileStatusTable />

                        </div>
                    </div>

                    {/* Footer */}

                </div>
                <div className="mt-4 bg-transparent h-10 flex flex-col items-center justify-center text-[#fff] text-[10px] ">
                    <div>Copyright © 2021 M2H Infotech LLC.</div>
                    <div>version 1.0</div>
                </div>
            </div>

        </>
    );
};

export default Home;
