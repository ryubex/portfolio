import { GoCodeSquare } from "react-icons/go"
import { CiMobile3 } from "react-icons/ci"
import { MdOutlineSpeed } from "react-icons/md"
import { PiSlidersDuotone } from "react-icons/pi"


import type { IconType } from "react-icons"

export interface Principle {
    id: number;
    title: string;
    description: string;
    icon: IconType;
    iconColor: string;
}

export const principles: Principle[] = [
    {
        id: 1,
        title: 'Clean Code',
        description: 
            `Writing self-documenting, modular, and maintainable TypeScript.
            Code is read far more often than it is written, making clarity paramount.`,
        icon: GoCodeSquare,
        iconColor: '#0159BF',
    },

    {
        id: 2,
        title: 'Responsive Mobule-First',
        description: 
            `Designing fluid layouts starting at touch interfaces, ensuring
            zero horizontal overflow, thumb-friendly targets, and seamless scaling
            up to desktop screens`,
        icon: CiMobile3,
        iconColor: '#15687B',
    },

    {
        id: 3,
        title: 'Performance & A11y',
        description: 
            `Prioritizing fast Time-To-Interactive, minimal bundle sizes,
            high semantic rigor, contrast compliace, and keyboard navigation
            as prim,ary criteria.`,
        icon: MdOutlineSpeed,
        iconColor: '#4749D5',
    },

    {
        id: 4,
        title: 'System Integration',
        description: 
            `Leveraging computer engineering discipline to understand
            whole-system mechanics: network latency, JSON payload
            optimization, and hardware limits.`,
        icon: PiSlidersDuotone,
        iconColor: '#1A1B1E',
    },
]