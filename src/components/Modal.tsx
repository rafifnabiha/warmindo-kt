import { ReactNode, useEffect } from 'react'
import { X } from 'lucide-react'
export default function Modal({title,onClose,children}:{title:string;onClose:()=>void;children:ReactNode}) {
 useEffect(()=>{const fn=(e:KeyboardEvent)=>{if(e.key==='Escape')onClose()};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)},[onClose])
 return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><section className="modal"><header><h2>{title}</h2><button className="icon-btn" onClick={onClose}><X size={19}/></button></header>{children}</section></div>
}