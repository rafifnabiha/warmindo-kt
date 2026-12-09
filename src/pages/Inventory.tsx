
import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Plus,
  Package,
  Pencil,
  Trash2,
  AlertTriangle
} from 'lucide-react'

import { supabase } from '../lib/supabase'
import type { InventoryItem } from '../types'
import { rupiah } from '../utils'
import Modal from '../components/Modal'

export default function Inventory({
  items,
  userId,
  refresh
}: {
  items: InventoryItem[]
  userId: string
  refresh: () => Promise<void>
}) {
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState<InventoryItem | null>(null)
  const [busy, setBusy] = useState(false)

  const [name, setName] = useState('')
  const [category, setCategory] = useState('Bahan baku')
  const [quantity, setQuantity] = useState('')
  const [unit, setUnit] = useState('pcs')
  const [cost, setCost] = useState('')
  const [min, setMin] = useState('')

  function open(item?: InventoryItem) {
    setEditing(item || null)
    setName(item?.name || '')
    setCategory(item?.category || 'Bahan baku')
    setQuantity(String(item?.quantity ?? ''))
    setUnit(item?.unit || 'pcs')
    setCost(String(item?.cost_price ?? ''))
    setMin(String(item?.min_stock ?? ''))
    setModal(true)
  }

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!name.trim() || !quantity || Number(quantity) < 0) {
      alert('Mohon isi nama barang dan jumlah stok dengan benar.')
      return
    }

    setBusy(true)

    try {
      const data = {
        user_id: userId,
        name: name.trim(),
        category,
        quantity: Number(quantity),
        unit,
        cost_price: Number(cost || 0),
        min_stock: Number(min || 0)
      }

      const res = editing
        ? await supabase
            .from('inventory')
            .update(data)
            .eq('id', editing.id)
        : await supabase
            .from('inventory')
            .insert(data)

      if (res.error) {
        alert(res.error.message)
        return
      }

      setModal(false)
      await refresh()
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Terjadi kesalahan.')
    } finally {
      setBusy(false)
    }
  }

  async function remove(id: string) {
    if (!confirm('Hapus barang ini?')) return

    const { error } = await supabase
      .from('inventory')
      .delete()
      .eq('id', id)

    if (error) {
      alert(error.message)
    } else {
      await refresh()
    }
  }

  const lowStock = items.filter(
    item => Number(item.quantity) <= Number(item.min_stock)
  ).length

  return (
    <>
      <div className="welcome-row">
        <div>
          <p className="eyebrow">PERSEDIAAN USAHA</p>
          <h1>Stok barang</h1>
          <p className="muted">
            Pantau persediaan bahan baku dan barang Warmindo.
          </p>
        </div>

        <button className="primary-btn" onClick={() => open()}>
          <Plus size={17} />
          Tambah barang
        </button>
      </div>

      <div className="inventory-summary">
        <div className="summary-tile">
          <Package />
          <div>
            <span>Total jenis barang</span>
            <b>{items.length} item</b>
          </div>
        </div>

        <div className="summary-tile warning-tile">
          <AlertTriangle />
          <div>
            <span>Stok perlu diperhatikan</span>
            <b>{lowStock} item</b>
          </div>
        </div>
      </div>

      <section className="panel table-panel">
        <div className="panel-heading">
          <div>
            <h2>Daftar persediaan</h2>
            <p className="muted">
              Jumlah stok dan estimasi nilai modal.
            </p>
          </div>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>NAMA BARANG</th>
                <th>KATEGORI</th>
                <th>STOK</th>
                <th>HARGA MODAL</th>
                <th>NILAI STOK</th>
                <th>AKSI</th>
              </tr>
            </thead>

            <tbody>
              {items.map(item => (
                <tr key={item.id}>
                  <td>
                    <b>{item.name}</b>
                  </td>

                  <td>
                    <span className="category-pill">
                      {item.category}
                    </span>
                  </td>

                  <td>
                    <span
                      className={
                        Number(item.quantity) <= Number(item.min_stock)
                          ? 'stock-low'
                          : 'stock-ok'
                      }
                    >
                      {item.quantity} {item.unit}
                    </span>
                  </td>

                  <td>{rupiah(Number(item.cost_price))}</td>

                  <td>
                    <b>
                      {rupiah(
                        Number(item.quantity) * Number(item.cost_price)
                      )}
                    </b>
                  </td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="icon-btn"
                        onClick={() => open(item)}
                        title="Edit"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        className="icon-btn danger-icon"
                        onClick={() => remove(item.id)}
                        title="Hapus"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {items.length === 0 && (
            <div className="empty-state">
              <Package size={28} />
              <b>Belum ada data stok</b>
              <span>
                Tambahkan bahan baku seperti mi, telur, beras,
                dan minuman.
              </span>
            </div>
          )}
        </div>
      </section>

      {modal && (
        <Modal
          title={editing ? 'Edit barang' : 'Tambah barang'}
          onClose={() => setModal(false)}
        >
          <form className="form-grid" onSubmit={save}>
            <label className="span-2">
              Nama barang
              <input
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Contoh: Mi instan goreng"
              />
            </label>

            <label>
              Kategori
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                <option>Bahan baku</option>
                <option>Minuman</option>
                <option>Produk jadi</option>
                <option>Perlengkapan</option>
                <option>Lainnya</option>
              </select>
            </label>

            <label>
              Satuan
              <input
                required
                value={unit}
                onChange={e => setUnit(e.target.value)}
                placeholder="pcs / bungkus / kg"
              />
            </label>

            <label>
              Jumlah stok
              <input
                type="number"
                min="0"
                step="0.01"
                required
                value={quantity}
                onChange={e => setQuantity(e.target.value)}
              />
            </label>

            <label>
              Batas stok minimum
              <input
                type="number"
                min="0"
                step="0.01"
                value={min}
                onChange={e => setMin(e.target.value)}
              />
            </label>

            <label className="span-2">
              Harga modal per satuan (Rp)
              <input
                type="number"
                min="0"
                value={cost}
                onChange={e => setCost(e.target.value)}
                placeholder="0"
              />
            </label>

            <div className="form-actions span-2">
              <button
                type="button"
                className="outline-btn"
                onClick={() => setModal(false)}
                disabled={busy}
              >
                Batal
              </button>

              <button
                type="submit"
                className="primary-btn"
                disabled={busy}
              >
                {busy ? 'Menyimpan...' : 'Simpan barang'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  )
}
