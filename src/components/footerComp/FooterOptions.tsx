import {useState} from 'react';

interface FooterOptionsProps{
    title: string;
    options: string[];
}

export default function FooterOption({title, options}: FooterOptionsProps){
    const [open, setOpen] = useState(false);
    return(
        <div className='border-b border-gray-700 md:border-none'>
            <button onClick={() => setOpen(!open)} className='w-full flex justify-between items-center py-3 md:py-0'>
                <span className='font-semibold'>{title}</span>
                <span className='md:hidden'>{open ? '-' : '+'}</span>
            </button>
        
        <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-40": "max-h-0 md:max-h-full"}`}>
            <ul>
                {options.map((option, index) => (
                    <li>
                        <button key={index} className='py-2 hover:cursor-pointer'>
                        {option}
                        </button>
                    </li>
                ))}
            </ul>
        </div>


        </div>
    )
}