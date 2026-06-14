"use client";

import { Inbox, MoreHorizontal, Save, Search, Star, Tag, Trash } from "lucide-react";


export default function Home() {

    return (
        <main className="flex w-screen h-screen flex-col">
            {/* Content */}
            <div className="w-screen h-screen bg-[#F5F5F5]">
                {/* Header */}
                <div className="flex justify-between items-center px-10 py-4 border-b">
                    <strong className="text-2xl">Mimir</strong>
                    <MoreHorizontal size={24}/>
                </div>
                {/* Body */}
                <div>
                    {/* First */}
                    <div className="flex flex-col mt-4 mx-4 bg-gray-200 rounded-[18px] [corner-shape:squircle]">
                        <div className="flex py-2 px-4 justify-between items-center"> <div className="flex gap-4"><Inbox/> All Items </div><div className="flex rounded-full bg-gray-300 px-2 py-1">10</div></div>
                        <div className="flex py-2 px-4 justify-between items-center"> <div className="flex gap-4"><Star/> Favorite </div><div className="flex rounded-full bg-gray-300 px-2 py-1">10</div></div>
                        
                    </div>
                    {/* Library */}
                    <div className="flex flex-col mt-4 mx-4 gap-2">
                        <div>Library </div>
                    <div className="flex flex-col  bg-gray-200 rounded-[18px] [corner-shape:squircle]">
                        <div className="flex py-2 px-4 justify-between items-center"> <div className="flex gap-4"><Inbox/> Lib-1</div><div className="flex rounded-full bg-gray-300 px-2 py-1">10</div></div>
                        <div className="flex py-2 px-4 justify-between items-center"> <div className="flex gap-4"><Star/> Lib-2 </div><div className="flex rounded-full bg-gray-300 px-2 py-1">10</div></div>
                        
                    </div>
                    </div>
                    {/* Tag */}
                    <div className="flex flex-col mt-4 mx-4 gap-2 pb-20">
                        <div>Tag </div>
                    <div className="flex flex-col  bg-gray-200 rounded-[18px] [corner-shape:squircle]">
                        <div className="flex py-2 px-4 justify-between items-center"> <div className="flex gap-4"><Tag/> Untagged </div><div className="flex rounded-full bg-gray-300 px-2 py-1">10</div></div>
                        
                    </div>
                    <div className="border-b"></div>
                    <div className="flex flex-col  bg-gray-200 rounded-[18px] [corner-shape:squircle]">
                        <div className="flex py-2 px-4 justify-between items-center"> <div className="flex gap-4"><Trash/> Trash </div><div className="flex rounded-full bg-gray-300 px-2 py-1">10</div></div>
                       
                    </div>
                    </div>
                </div>
            </div>
            <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
                <div className="flex gap-2 bg-primary/20 px-2 py-1.5 rounded-[18px] [corner-shape:squircle]">
                    <button className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-[18px] [corner-shape:squircle] hover:scale-105 transition">
                        <Search size={18}/>
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-[18px] [corner-shape:squircle] hover:scale-105 transition">
                        <Save size={18}/>
                        Save
                    </button>
                </div>
            </div>
        </main>
    );
}