const rowLabels = [
    'CB 102', 'CB 103', 'CB 202', 'CB 203', 'CB 2C2', 'CB 192', 'CB 292',
    'CB 190', 'CB 191', 'CB 195', 'CB 295', 'CB 196', 'CB 296', 'CB 199',
    'CB 299', 'CB 999', 'CB 001', 'CB 002', 'CB 003', 'CB 004'
];

export default function FileStatusTable() {
    return (
        <div className="flex-1 border-[2px] border-[#93845b] p-1 bg-white">
            <h3 className="text-[#3288b8] text-lg font-bold mb-1 ml-2">File Status Today</h3>
            <div className="w-full">
                <table className="table-fixed w-full border-separate border-spacing-[1.5px] text-center text-[10px] bg-white">
                    <thead>
                        <tr>
                            <th className="bg-white p-1.5 w-[70px] border border-[#cad9e6]"></th>
                            <th className="bg-white p-1 font-bold text-[#444] border border-[#cad9e6]">Under Process</th>
                            <th className="bg-white p-1 font-bold text-[#444] border border-[#cad9e6]">ACK</th>
                            <th className="bg-white p-1 font-bold text-[#444] border border-[#cad9e6]">NAK</th>
                            <th className="bg-white p-1 font-bold text-[#444] border border-[#cad9e6]">Others</th>
                            <th className="bg-white p-1 font-bold text-[#444] border border-[#cad9e6]">Total</th>
                            <th className="bg-white p-1 font-bold text-[#008800] border border-[#cad9e6]">Incoming</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rowLabels.map((label, i) => (
                            <tr key={i}>
                                <td className="bg-[#f7f8fa] p-0 h-[24px] text-left font-bold text-[#444] pl-2 border border-[#cad9e6]">{label}</td>
                                <td className="bg-[#eef6fc] p-0 h-[24px] border border-[#cad9e6]"></td>
                                <td className="bg-[#eef6fc] p-0 h-[24px] border border-[#cad9e6]"></td>
                                <td className="bg-[#eef6fc] p-0 h-[24px] border border-[#cad9e6]"></td>
                                <td className="bg-[#eef6fc] p-0 h-[24px] border border-[#cad9e6]"></td>
                                <td className="bg-[#eef6fc] p-0 h-[24px] border border-[#cad9e6]"></td>
                                <td className="bg-[#fdfde3] p-0 h-[24px] border border-[#cad9e6]"></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
