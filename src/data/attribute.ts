import { RiLayoutMasonryLine } from "react-icons/ri"
import { MdOutlineApi, MdOutlinePsychology } from "react-icons/md"
import { LuMonitorSmartphone } from "react-icons/lu"

import type { IconType } from "react-icons"

export interface Attribute{
    id: number;
    title: string;
    description: string;
    icon: IconType;
    iconColor: string;
    iconBg: string;
}

export const attributes: Attribute[] = [
    {
        id: 1,
        title: 'Clean Architecture',
        description: 
            `Components designed with strict single-responsibility principles,
            explicit TypeScript interfaces, and composable layout hooks.`,
        icon: RiLayoutMasonryLine,
        iconColor: '#0159BF',
        iconBg: '#F1EDF0'
    },

    {
        id: 2,
        title: 'Performance First',
        description: 
            `Optimized network payloads, image responsive delivery, lazy
            component loading, and zero layout cumulative shits (CLS.)`,
        icon: MdOutlineApi,
        iconColor: '#0159BF',
        iconBg: '#F1EDF0'
    },

    {
        id: 3,
        title: 'Responsive Adaptability',
        description: 
            `MFluid layouts tailored across ultra-wide monitors down to
            compact mobile phones with tactile gestures and accessible
            targets.`,
        icon: LuMonitorSmartphone,
        iconColor: '#0159BF',
        iconBg: '#F1EDF0'
    }
]