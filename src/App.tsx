import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase, isSupabaseConfigured } from './lib/supabase'
import type { InventoryItem, Page, Transaction } from './types'

import AuthScreen from './components/AuthScreen'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Inventory from './pages/Inventory'
import Reports from './pages/Reports'

export default function App() {
 const [session,setSession]=useState<Session|null>(null),[loading,setLoading]=useState(true),[page,setPage]=useState<Page>('dashboard')
 const [transactions,setTransactions]=useState<Transaction[]>([]),[items,setItems]=useState<InventoryItem[]>([])
 useEffect(()=>{supabase.auth.getSession().then(({data})=>{setSession(data.session);setLoading(false)});const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,s)=>setSession(s));return()=>subscription.unsubscribe()},[])
 async function refresh(){if(!session?.user)return;const [t,i]=await Promise.all([supabase.from('transactions').select('*').order('transaction_date',{ascending:false}).order('created_at',{ascending:false}),supabase.from('inventory').select('*').order('name')]);if(t.error)console.error(t.error);else setTransactions(t.data||[]);if(i.error)console.error(i.error);else setItems(i.data||[])}
 useEffect(()=>{if(session)refresh();else{setTransactions([]);setItems([])}},[session])
 if(loading)return <div className="loading-screen">Membuka pembukuan...</div>
 if(!isSupabaseConfigured)return <div className="config-screen"><div className="brand-mark"><span>W</span></div><h1>Hubungkan Supabase dulu</h1><p>Salin <code>.env.example</code> menjadi <code>.env.local</code>, lalu isi <b>VITE_SUPABASE_URL</b> dan <b>VITE_SUPABASE_ANON_KEY</b>. Jalankan ulang <code>npm run dev</code>.</p></div>
 if(!session)return <AuthScreen/>
 return <Layout page={page} setPage={setPage} email={session.user.email||'Pengguna'} onLogout={()=>supabase.auth.signOut()}>
 {page==='dashboard'&&<Dashboard transactions={transactions} setPage={setPage}/>}
 {page==='transactions'&&<Transactions transactions={transactions} userId={session.user.id} refresh={refresh}/>}
 {page==='inventory'&&<Inventory items={items} userId={session.user.id} refresh={refresh}/>}
 {page==='reports'&&<Reports transactions={transactions}/>}
 </Layout>
}