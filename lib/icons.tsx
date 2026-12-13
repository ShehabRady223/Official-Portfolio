import type { IconType } from "react-icons";
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiNestjs, SiExpress, SiDotnet, SiN8N, SiMongodb, SiJest, SiDocker, SiGit } from "react-icons/si";
import { FiLayers, FiZap, FiShield, FiCode, FiMonitor, FiServer, FiDatabase, FiTool, FiCheckSquare, FiShoppingCart, FiActivity, FiCpu } from "react-icons/fi";

const map: Record<string, IconType> = {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiNestjs, SiExpress, SiDotnet, SiN8N, SiMongodb, SiJest, SiDocker, SiGit,
  FiLayers, FiZap, FiShield, FiMonitor, FiServer, FiDatabase, FiTool, FiCheckSquare, FiShoppingCart, FiActivity, FiCpu,
};
export const getIcon = (name: string): IconType => map[name] ?? FiCode;
