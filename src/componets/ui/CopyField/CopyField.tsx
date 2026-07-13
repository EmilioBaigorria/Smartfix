import React, { useState, type FC } from 'react'

interface ICopyField {
    label: string
    text: string
}

export const CopyField: FC<ICopyField> = ({ text, label }) => {

    const [copied, setCopied] = useState(false)

    const handleCopy = async () => {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
    }
    return (
        <div
            onClick={handleCopy}
            className={`w-xs flex items-center justify-between px-4 py-3 rounded-md border cursor-pointer 
                                select-none transition-colors duration-150
                            ${copied ? "border-green-400 bg-green-50 dark:bg-green-950 text-green-300"
                    : "border-gray-200 bg-white hover:bg-gray-50 text-black"
                }`}>
            {/*Texto*/}
            <div>
                <p className="text-xs mb-0.5">{label}</p>
                <p className="text-2xs font-mono">{text}</p>
            </div>
            {/*Icono*/}
            <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded 
                                    transition-colors duration-150
                                ${copied ? "text-green-300 "
                    : ""
                }`}>
                {copied ? <img src="/check_green.svg" alt="" /> : <img src="/copy_black.svg" />}
            </div>
        </div>
    )
}