import '../../styles/features/public-hub.css'
import { GamesHubClient } from './GamesHubClient'

export const metadata = {
  title: 'Thư viện BoardGame & Bảng điểm chuẩn | BGScore',
  description:
    'Khám phá danh sách BoardGame phổ biến, thông số người chơi, thời lượng, cấu trúc bảng điểm và phe phái trên BGScore.',
  alternates: {
    canonical: 'https://www.homeboard.fun/games',
  },
  openGraph: {
    title: 'Thư viện BoardGame & Bảng điểm chuẩn | BGScore',
    description:
      'Tra cứu thông tin BoardGame, cấu trúc bảng điểm mẫu và danh sách phe phái trên BGScore.',
    url: 'https://www.homeboard.fun/games',
    type: 'website',
  },
}

export default function PublicGamesPage() {
  return <GamesHubClient />
}
