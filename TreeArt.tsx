import { motion } from 'framer-motion';
import { Gift as GiftIcon, Star } from 'lucide-react';
import type { Gift, TreeTheme } from '../types';
const themeClass: Record<TreeTheme, string> = { classic: 'tree-classic', gold: 'tree-gold', winter: 'tree-winter', candy: 'tree-candy', midnight: 'tree-midnight' };
type Props = { theme: TreeTheme; gifts?: Gift[]; onGiftClick?: (gift: Gift) => void; interactive?: boolean };
export default function TreeArt({ theme, gifts = [], onGiftClick, interactive = false }: Props) {
 return <div className={`tree-art ${themeClass[theme]}`} aria-label="Decorated Christmas tree">
   <div className="tree-glow"/><Star className="tree-star" fill="currentColor" size={42}/>
   <div className="tree-layer layer-one"/><div className="tree-layer layer-two"/><div className="tree-layer layer-three"/><div className="tree-trunk"/>
   {Array.from({length:12},(_,i)=><motion.i key={i} className={`ornament ornament-${i%4}`} style={{left:`${25+(i%3)*25+(i%2?4:-4)}%`,top:`${22+Math.floor(i/3)*17}%`}} animate={{opacity:[.75,1,.75],scale:[.95,1.08,.95]}} transition={{duration:2.4+i*.12,repeat:Infinity}}/>)}
   <div className="tree-gifts">{gifts.slice(0,8).map((gift,i)=><button className={`tree-present present-${i%4}`} key={gift.id} title={gift.opened?'Opened gift':'Gift — tap to open'} onClick={()=>interactive&&onGiftClick?.(gift)} disabled={!interactive}><GiftIcon size={22}/><span className="gift-dot"/></button>)}{gifts.length===0&&<><span className="decor-present dp1"/><span className="decor-present dp2"/><span className="decor-present dp3"/></>}</div>
 </div>;
}
