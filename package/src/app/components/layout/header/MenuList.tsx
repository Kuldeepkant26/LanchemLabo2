'use client';
import { usePathname } from 'next/navigation'
import Image from "next/image";

const MenuList = ({ item, closeMenu }: { item: any, closeMenu: any }) => {
    const { title } = item;
    const pathname = usePathname();
    const isActive = false; // navigation disabled

    return (
        <li className="group flex items-center gap-3 transition-all duration-500 ease-in-out">
            <div
                className={`overflow-hidden transition-all duration-500 ease-in-out 
                ${isActive ? "max-w-6 opacity-100" : "max-w-0 opacity-0"} 
                group-hover:max-w-6 group-hover:opacity-100`}
            >
                <Image
                    src="/images/Icon/secondary-leaf.svg"
                    alt="icon"
                    height={20}
                    width={20}
                    className="animate-spin dark:hidden"
                />
                <Image
                    src="/images/Icon/primary-leaf.svg"
                    alt="icon"
                    height={20}
                    width={20}
                    className="animate-spin hidden dark:block"
                />
            </div>
            <button
                type="button"
                disabled
                aria-disabled="true"
                title="Temporarily disabled"
                className="text-secondary dark:text-white/80 text-2xl font-bold opacity-60 cursor-not-allowed"
            >
                {title}
            </button>
        </li>
    );
};

export default MenuList;
