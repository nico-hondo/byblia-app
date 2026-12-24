import { LuSearch } from "react-icons/lu";
import { TbLayoutSidebarLeftCollapseFilled } from "react-icons/tb";
import { TbLayoutSidebarRightCollapseFilled } from "react-icons/tb";

const books = [
  { code: "KEJ", name: "Kejadian", chapters: 50 },
  { code: "KEL", name: "Keluaran", chapters: 40 },
  { code: "IMA", name: "Imamat", chapters: 27 },
  { code: "BIL", name: "Bilangan", chapters: 36 },
  { code: "ULA", name: "Ulangan", chapters: 34 },
  { code: "YOS", name: "Yosua", chapters: 24 },
  { code: "HAK", name: "Hakim-hakim", chapters: 21 },
  { code: "RUT", name: "Rut", chapters: 4 },
  { code: "1SA", name: "1 Samuel", chapters: 31 },
  { code: "2SA", name: "2 Samuel", chapters: 24 },
  { code: "1RA", name: "1 Raja-raja", chapters: 22 },
  { code: "2RA", name: "2 Raja-raja", chapters: 25 },
  { code: "1TA", name: "1 Tawarikh", chapters: 29 },
  { code: "2TA", name: "2 Tawarikh", chapters: 36 },
  { code: "EZR", name: "Ezra", chapters: 10 },
  { code: "NEH", name: "Nehemia", chapters: 13 },
  { code: "EST", name: "Ester", chapters: 10 },
  { code: "AYB", name: "Ayub", chapters: 42 },
  { code: "MZM", name: "Mazmur", chapters: 150 },
  { code: "AMS", name: "Amsal", chapters: 31 },
  { code: "PKH", name: "Pengkhotbah", chapters: 12 },
  { code: "KID", name: "Kidung Agung", chapters: 8 },
  { code: "YES", name: "Yesaya", chapters: 66 },
  { code: "YER", name: "Yeremia", chapters: 52 },
  { code: "RAT", name: "Ratapan", chapters: 5 },
  { code: "YEH", name: "Yehezkiel", chapters: 48 },
  { code: "DAN", name: "Daniel", chapters: 12 },
  { code: "HOS", name: "Hosea", chapters: 14 },
  { code: "YOE", name: "Yoel", chapters: 3 },
  { code: "AMO", name: "Amos", chapters: 9 },
  { code: "OBA", name: "Obaja", chapters: 1 },
  { code: "YUN", name: "Yunus", chapters: 4 },
  { code: "MIK", name: "Mikha", chapters: 7 },
  { code: "NAH", name: "Nahum", chapters: 3 },
  { code: "HAB", name: "Habakuk", chapters: 3 },
  { code: "ZEF", name: "Zefanya", chapters: 3 },
  { code: "HAG", name: "Hagai", chapters: 2 },
  { code: "ZAK", name: "Zakharia", chapters: 14 },
  { code: "MAL", name: "Maleakhi", chapters: 4 },
]

function Sidebar({className=""}) {
  return (
    <>
        <section className={`border-r border-gray-800 overflow-y-auto ${className} flex flex-col gap-1`}>
            <div className="flex justify-between items-center px-4 py-4 border-b border-gray-800">
                <div className="w-46 h-10 flex flex-row gap-4 bg-white/5 text-xs text-gray-300 border border-gray-800  items-center rounded-xl">
                    <LuSearch className="text-gray-400 text-sm ml-4"/>
                    <input 
                        type="text"
                        placeholder="Cari Kitab..."
                        className="w-full min-w-0 bg-transparent text-xs text-gray-300 outline-none"
                    />
                </div>
                <div className="flex justify-center items-center w-10 h-10 rounded-md cursor-pointer hover:bg-white/10 transition-all duration-300">
                    <TbLayoutSidebarLeftCollapseFilled className="text-gray-400 text-xl cursor-pointer hover:text-gray-300 transition-all duration-300"/>
                </div>
            </div>
            <div className="flex flex-col gap-4 px-4 py-4">
                <div className="flex flex-col gap-4">
                    <h2 className="uppercase text-xs font-medium tracking-widest">perjanjian lama</h2>
                    <ul className="flex flex-col gap-1 text-xs">
                    {books.map((book) => (
                        <li
                        key={book.code}
                        className="grid grid-cols-[3rem_1fr_auto] items-center px-2 py-2 rounded-md cursor-pointer hover:bg-white/5"
                        >
                        <span className="font-bold text-gray-400">{book.code}</span>
                        <span className="text-gray-200">{book.name}</span>
                        <span className="text-gray-400">{book.chapters}</span>
                        </li>
                    ))}
                    </ul>
                </div>
            </div>
        </section>
    </>
  )
}

export default Sidebar