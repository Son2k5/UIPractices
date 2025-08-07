import React, { useState, useEffect } from "react";
import CollectionCard from "./CollectionCards";
type Collection = {
    title: string;
    count: string;
    mainImage: string;
    images: string[];
}



const tags = ['Profile', 'New York', 'Relaxing', 'Person', 'Fashion'];
const Collections: React.FC = () => {

    const [collections, setCollections] = useState<Collection[]>([]);
    useEffect(() => {
        fetch('../public/Collection.j')
            .then(res => res.json())
            .then((data) => setCollections(data))
    }, [])

    return (
        <div className="relative inline-flex flex-col w-[1439px] h-[653px] p-[62px] bg-white shadow-md rounded-[26px] ">
            <div className="flex flex-col">
                <div className="font-merriweather text-[32px] font-bold text-[#0E0E38]">Popular Collections</div>
                <div className="flex flex-wrap gap-3 mt-6">
                    {tags.map((tag, idx) =>
                        <button
                            key={idx}
                            className="bg-gray-200 px-5 py-2 rounded-[8px] text-[#171435] text-sm shadow-md hover:bg-gray-100 transition"
                        >
                            {tag}
                        </button>)}
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-5">
                {collections.map((item, idx) => (
                    <CollectionCard key={idx} {...item} />
                ))}
            </div>
        </div>
    );
}
export default Collections;