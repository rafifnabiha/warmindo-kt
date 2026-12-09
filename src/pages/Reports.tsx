import { useMemo, useState } from 'react'
import { Download, CalendarDays, TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import type { Transaction } from '../types'
import { downloadCsv, rupiah, monthStart, today } from '../utils'
import StatCard from '../components/StatCard'

export default function Reports({
  transactions
}: {
  transactions: Transaction[]
}) {
  const [from, setFrom] = useState(monthStart())
  const [to, setTo] = useState(today())

  const rows = useMemo(
    () =>
      transactions.filter(
        transaction =>
          transaction.transaction_date >= from &&
          transaction.transaction_date <= to
      ),
    [transactions, from, to]
  )

  const income = rows
    .filter(transaction => transaction.type === 'income')
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0)

  const expense = rows
    .filter(transaction => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0)

  const groups = Object.values(
    rows.reduce<
      Record<
        string,
        { category: string; type: string; total: number; count: number }
      >
    >((acc, transaction) => {
      const key = `${transaction.type}-${transaction.category}`

      acc[key] ??= {
        category: transaction.category,
        type: transaction.type,
        total: 0,
        count: 0
      }

      acc[key].total += Number(transaction.amount)
      acc[key].count += 1

      return acc
    }, {})
  )

  function exportReport() {
    downloadCsv('laporan-warmindo.csv', [
      ['Tanggal', 'Jenis', 'Kategori', 'Keterangan', 'Jumlah'],
      ...rows.map(transaction => [
        transaction.transaction_date,
        transaction.type,
        transaction.category,
        transaction.description,
        transaction.amount
      ])
    ])
  }

  return (
    <>
      <div className="welcome-row">
        <div>
          <p className="eyebrow">ANALISIS KEUANGAN</p>
          <h1>Laporan</h1>
          <p className="muted">
            Lihat rekap keuangan berdasarkan periode.
          </p>
        </div>

        <button className="outline-btn" onClick={exportReport}>
          <Download size={16} />
          Export laporan
        </button>
      </div>

      <section className="panel filter-panel">
        <div className="filter-title">
          <CalendarDays size={18} />
          <b>Periode laporan</b>
        </div>

        <label>
          Dari tanggal
          <input
            type="date"
            value={from}
            onChange={event => setFrom(event.target.value)}
          />
        </label>

        <label>
          Sampai tanggal
          <input
            type="date"
            value={to}
            min={from}
            onChange={event => setTo(event.target.value)}
          />
        </label>
      </section>

      <div className="stats-grid report-stats">
        <StatCard
          label="Total pemasukan"
          value={rupiah(income)}
          icon={<TrendingUp size={19} />}
          tone="green"
        />
        <StatCard
          label="Total pengeluaran"
          value={rupiah(expense)}
          icon={<TrendingDown size={19} />}
          tone="orange"
        />
        <StatCard
          label="Selisih periode"
          value={rupiah(income - expense)}
          icon={<Wallet size={19} />}
          tone="blue"
        />
      </div>

      <section className="panel table-panel">
        <div className="panel-heading">
          <div>
            <h2>Rincian per kategori</h2>
            <p className="muted">
              {rows.length} transaksi dalam periode terpilih.
            </p>
          </div>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>KATEGORI</th>
                <th>JENIS</th>
                <th>JUMLAH TRANSAKSI</th>
                <th>TOTAL</th>
              </tr>
            </thead>

            <tbody>
              {groups.map((group, index) => (
                <tr key={`${group.type}-${group.category}-${index}`}>
                  <td>
                    <b>{group.category}</b>
                  </td>
                  <td>
                    <span
                      className={`category-pill ${
                        group.type === 'income'
                          ? 'income-pill'
                          : 'expense-pill'
                      }`}
                    >
                      {group.type === 'income'
                        ? 'Pemasukan'
                        : 'Pengeluaran'}
                    </span>
                  </td>
                  <td>{group.count} kali</td>
                  <td
                    className={
                      group.type === 'income' ? 'positive' : 'negative'
                    }
                  >
                    {rupiah(group.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {groups.length === 0 && (
            <div className="empty-table">
              Tidak ada transaksi pada periode ini.
            </div>
          )}
        </div>
      </section>
    </>
  )
}
