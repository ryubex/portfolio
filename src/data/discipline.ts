import { RiLayoutMasonryLine } from "react-icons/ri"
import { MdOutlineApi, MdOutlinePsychology } from "react-icons/md"
import { LuMonitorSmartphone } from "react-icons/lu"

import type { IconType } from "react-icons"

export interface Discipline {
    id: number;
    title: string;
    description: string;
    icon: IconType;
}

export const disciplines: Discipline[] = [
    {
        id: 1,
        title: "Component Architecture",
        description: 
            `Modular, re-usable React primitives built with clean separation of
            concerns and deterministic property contracts.`,
        icon: RiLayoutMasonryLine,
    },

    {
        id: 2,
        title: "API & Async Integration",
        description: 
            `Handling asynchronous REST state, resilient data transformation,
            query debounce, and robust error boundaries.`,
        icon: MdOutlineApi,
    },

    {
        id: 3,
        title: "Mobile-First Adaptability",
        description: 
            `MFluid layouts calibrated across ultrawide monitors down to
            compact mobile phones with zero horizontal reflow defects.`,
        icon: LuMonitorSmartphone,
    },

    {
        id: 4,
        title: "Engineer Rigor",
        description: 
            `Rooted in computer engineering principles: methodical debugging,
            clean git workflows, and continuous self-driven upskilling.`,
        icon: MdOutlinePsychology,
    },
]