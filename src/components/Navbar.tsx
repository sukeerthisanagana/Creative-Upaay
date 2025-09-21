// src/components/Navbar.tsx

import { Bell, Settings, Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="w-full bg-white flex items-center justify-between px-6 py-4 border-b-3 border-gray-300">
      {/* Search bar */}
      <div className="flex items-center gap-3 flex-1 max-w-lg bg-gray-200 h-[40px] w-[120px] rounded-lg">
        <Search className="text-gray-500 w-5 h-5" />
        <input
          type="text"
          placeholder="Search for anything..."
          className="w-full bg-transparent outline-none text-gray-700"
        />
      </div>

      {/* Icons + Profile */}
      <div className="flex items-center gap-6">
        <Bell className="text-gray-600 cursor-pointer hover:text-indigo-600" />
        <Settings className="text-gray-600 cursor-pointer hover:text-indigo-600" />

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="font-medium text-gray-800">S.Devi Sukeerthi</p>
            <p className="text-sm text-gray-500">Bhimavaram, India</p>
          </div>
          <img
            src="https://images.contentstack.io/v3/assets/bltcedd8dbd5891265b/blt134818d279038650/6668df6434f6fb5cd48aac34/beautiful-flowers-rose.jpeg?q=70&width=1920&auto=webp"
            alt="User"
            className="w-10 h-10 rounded-full border"
          />
        </div>
      </div>
    </header>
  );
}