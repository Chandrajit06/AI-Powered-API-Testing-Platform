"use client";

import { Search } from "lucide-react";
import { useState, useEffect } from "react";
import {
    Command,
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";


const SearchBar = () => {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"){
                e.preventDefault();
                setOpen((open) => !open);
            }
        }
        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, [])

    return (
        <>
            <button
                onClick={() => {setOpen(true)}}
                className="relative flex flex-1 cursor-text items-center justify-between self-stretch rounded bg-zinc-900 px-4 py-2 text-gray-500 transition hover:bg-zinc-800 hover:text-gray-200 focus-visible:bg-zinc-700 focus-visible:text-gray-200 overflow-hidden"
            >
                <span className="inline-flex flex-1 items-center">
                    <Search size={16} className="mr-2" />
                    <span className="text-xs text-left">Search</span>
                </span>
                <span className="flex space-x-1">
                    <kbd className="px-1 py-0.5 text-xs bg-zinc-700 rounded">
                        Ctrl+K
                    </kbd>
                </span>
            </button>

            <CommandDialog open={open} onOpenChange={setOpen}>
                <Command className="bg-zinc-900 border border-zinc-800">
                    <CommandInput
                        placeholder="Type a command or search..."
                        className="bg-transparent border-none text-gray-300 placeholder:text-gray-500"
                    />
                    <CommandList className="bg-zinc-900">
                        <CommandEmpty className="text-gray-500 py-6 text-center">
                            No results found.
                        </CommandEmpty>
                        <CommandGroup>
                            <CommandItem
                                onSelect={() => setOpen(false)}
                                className="text-gray-300 hover:bg-zinc-800"
                            >
                                <span>Pre-request Script</span>
                            </CommandItem>
                            <CommandItem
                                onSelect={() => setOpen(false)}
                                className="text-gray-300 hover:bg-zinc-800"
                            >
                                <span>Tests</span>
                            </CommandItem>
                            <CommandItem
                                onSelect={() => setOpen(false)}
                                className="text-gray-300 hover:bg-zinc-800"
                            >
                                <span>Variables</span>
                            </CommandItem>
                            <CommandItem
                                onSelect={() => setOpen(false)}
                                className="text-gray-300 hover:bg-zinc-800"
                            >
                                <span>Documentation</span>
                            </CommandItem>
                        </CommandGroup>
                    </CommandList>

                    <div className="flex items-center justify-between px-3 py-2 border-t border-zinc-800 bg-zinc-900">
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <div className="flex items-center space-x-1">
                                <kbd className="px-1.5 py-0.5 bg-zinc-800 text-gray-400 rounded text-xs">
                                    ↑
                                </kbd>
                                <kbd className="px-1.5 py-0.5 bg-zinc-800 text-gray-400 rounded text-xs">
                                    ↓
                                </kbd>
                                <span>to navigate</span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <kbd className="px-1.5 py-0.5 bg-zinc-800 text-gray-400 rounded text-xs">
                                    ↵
                                </kbd>
                                <span>to select</span>
                            </div>
                        </div>
                        <div className="flex items-center space-x-1 text-xs text-gray-500">
                            <kbd className="px-1.5 py-0.5 bg-zinc-800 text-gray-400 rounded text-xs">
                                ESC
                            </kbd>
                            <span>to close</span>
                        </div>
                    </div>
                </Command>
            </CommandDialog>
        </>
    );
};

export default SearchBar;


/*
useEffect(..., []) runs once after the component mounts and sets up the listener
down runs on every key press, but only acts if k is pressed while metaKey (⌘) or ctrlKey is held.
e.preventDefault() stops the browser's own Ctrl+K action
setOpen((open) => !open) flips the value. The function form always receives the latest state
addEventListener -> tells the browser, "whenever any key is pressed, run down."
The returned function removes the listener when the component unmounts, so listeners don't pile up.

CommandDialog is the popup. open={open} controls whether it shows, and onOpenChange={setOpen} lets it update your state when you press ESC or click outside.
CommandInput and CommandList give you type-to-filter and arrow key navigation. 
CommandEmpty appears when nothing matches.
*/