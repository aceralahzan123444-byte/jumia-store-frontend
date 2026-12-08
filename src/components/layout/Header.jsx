import TopHeader from "./TopHeader";
import BottomHeader from "./BottomHeader";
export default function Header() {
  return (
    <header className="flex flex-col items-center justify-between border-b border-gray-100 shadow-[0px_0px_10px_0px_#121416] w-full py-3 px-4">
      <TopHeader />
      <BottomHeader />
    </header>
  );
}
