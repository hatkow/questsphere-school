import type { Metadata } from 'next'
import Link from 'next/link'
import { Building2, Mail } from 'lucide-react'
import PageHero from '@/components/layout/PageHero'

export const metadata: Metadata = {
  title: '運営会社',
  description:
    'クエストスフィアスクールを運営するクエストスフィア株式会社の会社概要です。事業内容・所在地などをご案内します。',
  alternates: { canonical: '/company' },
}

const info: [string, React.ReactNode][] = [
  ['会社名', 'クエストスフィア株式会社（Quest Sphere Co., Ltd.）'],
  ['設立', '2024年8月7日'],
  ['代表者', '代表取締役　須藤 優子'],
  ['所在地', '〒182-0026　東京都調布市小島町二丁目51番地2号 寿ビル2F'],
  ['資本金', '1,000,000円'],
  [
    '事業内容',
    <>
      ウェブサイト・ECサイトの企画制作運営、SEO等のマーケティング支援、広告代理業、
      システム・アプリケーション開発、SNS広告運用、動画制作、企業ブランディング、
      WEB技術の内製化支援、ならびに動画学習サービス「クエストスフィアスクール」の運営
    </>,
  ],
  ['お取引銀行', '西武信用金庫／三井住友銀行'],
  ['企業サイト', <a href="https://quest-sphere.co.jp/" target="_blank" rel="noopener noreferrer" className="font-bold text-est-600 hover:underline">https://quest-sphere.co.jp/</a>],
  ['お問い合わせ', <Link href="/contact" className="font-bold text-est-600 hover:underline">お問い合わせフォーム</Link>],
]

export default function CompanyPage() {
  return (
    <>
      <PageHero eyebrow="COMPANY" title="運営会社" description="クエストスフィアスクールを運営する会社の概要です。" />

      <div className="container-x py-12">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-est-50 text-est-600">
              <Building2 size={24} />
            </span>
            <div>
              <p className="text-lg font-black">クエストスフィア株式会社</p>
              <p className="text-sm text-slate-500">Web・DX・AIで企業の成長を支援する会社</p>
            </div>
          </div>

          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {info.map(([label, value], i) => (
                  <tr key={i} className="border-b border-slate-100 last:border-0">
                    <th className="w-40 bg-slate-50 px-5 py-4 text-left align-top font-bold text-slate-700">
                      {label}
                    </th>
                    <td className="px-5 py-4 text-slate-700">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary"><Mail size={16} /> お問い合わせ</Link>
            <Link href="/courses" className="btn-outline">コースを見る</Link>
          </div>
        </div>
      </div>
    </>
  )
}
