import type { ReactNode } from 'react'
import { LayoutDashboard, ReceiptText, Package, ChartNoAxesCombined, LogOut, Coffee, Menu, X } from 'lucide-react'
import type { Page } from '../types'
import { useState } from 'react'
const nav = [
  {id:'dashboard',label:'Dashboard',icon:LayoutDashboard},
  {id:'transactions',label:'Transaksi',icon:ReceiptText},
  {id:'inventory',label:'Stok barang',icon:Package},
  {id:'reports',label:'Laporan',icon:ChartNoAxesCombined}
] as const
export default function Layout({page,setPage,email,onLogout,children}:{page:Page;setPage:(p:Page)=>void;email:string;onLogout:()=>void;children:ReactNode}) {
  const [open,setOpen]=useState(false)
  return <div className="app-shell">
    <aside className={`sidebar ${open?'sidebar-open':''}`}>
      <div className="side-brand"><div className="brand-mark small"><Coffee size={20}/></div><div><b>Warmindo</b><span>BOOKKEEPING</span></div><button className="mobile-close icon-btn" onClick={()=>setOpen(false)}><X/></button></div>
      <div className="side-label">MENU UTAMA</div>
      <nav>{nav.map(item=>{const Icon=item.icon;return <button key={item.id} className={`nav-link ${page===item.id?'active':''}`} onClick={()=>{setPage(item.id);setOpen(false)}}><Icon size={18}/>{item.label}</button>})}</nav>
      <div className="sidebar-bottom"><div className="user-chip"><div className="avatar">{email.slice(0,1).toUpperCase()}</div><div className="user-text"><b>{email.split('@')[0]}</b><span>{email}</span></div></div><button className="logout-btn" onClick={onLogout}><LogOut size={17}/> Keluar</button></div>
    </aside>
    {open&&<button className="scrim" onClick={()=>setOpen(false)} aria-label="Tutup menu"/>}
    <main className="main-area"><header className="topbar"><button className="mobile-menu icon-btn" onClick={()=>setOpen(true)}><Menu/></button><div><span className="topbar-kicker">WARMINDO /</span> <b>{nav.find(n=>n.id===page)?.label}</b></div><div className="topbar-right"><span className="online-dot"/> Data tersinkronisasi</div></header><div className="page-content">{children}</div></main>
  </div>
}