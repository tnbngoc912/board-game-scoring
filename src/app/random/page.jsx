import { RandomWheelClient } from './RandomWheelClient'

export const metadata = {
  title: 'Vòng quay chọn BoardGame ngẫu nhiên | BGScore',
  description:
    'Quay vòng quay may mắn để chọn BoardGame ngẫu nhiên cho buổi tụ họp hội bạn. Lọc nhanh theo số người chơi, dùng tủ game nhóm hoặc tự thêm game tùy chỉnh miễn phí trên BGScore.',
  alternates: {
    canonical: 'https://www.homeboard.fun/random',
  },
  openGraph: {
    title: 'Vòng quay chọn BoardGame ngẫu nhiên | BGScore',
    description:
      'Không biết hôm nay chơi BoardGame gì? Dùng vòng quay ngẫu nhiên BGScore để chốt game nhanh trong 5 giây.',
    url: 'https://www.homeboard.fun/random',
    type: 'website',
  },
}

export default function RandomGameWheelPage() {
  return <RandomWheelClient />
}
