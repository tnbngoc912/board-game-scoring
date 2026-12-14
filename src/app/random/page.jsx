import { RandomWheelClient } from './RandomWheelClient'
import { buildPageMetadata, fetchSeoPagesConfig } from '../../lib/seo'

const SITE_URL = 'https://www.homeboard.fun'

export async function generateMetadata() {
  const seoPages = await fetchSeoPagesConfig()

  return buildPageMetadata('random', seoPages, {
    alternates: {
      canonical: `${SITE_URL}/random`,
    },
    openGraph: {
      url: `${SITE_URL}/random`,
    },
  })
}

const RANDOM_WHEEL_FAQS = [
  {
    question: 'Hôm nay chơi board game gì cho nhóm 2, 3, 4 hoặc 6+ người?',
    answer:
      'Bạn chỉ cần chọn số người chơi tương ứng (2, 3, 4, 5 hoặc 6+ người) trên vòng quay BGScore để lọc nhanh các tựa board game phù hợp, sau đó bấm Quay để chọn ngẫu nhiên trong 5 giây.',
  },
  {
    question: 'Có tự thêm tên board game của riêng nhóm vào vòng quay được không?',
    answer:
      'Có. Bạn có thể dùng danh sách board game phổ biến có sẵn, lấy trực tiếp từ tủ game của nhóm khi đăng nhập, hoặc tự nhập thêm bất kỳ tên game nào muốn đưa lên vòng quay.',
  },
  {
    question: 'Quay ra game xong có xem cách tính điểm và ghi điểm luôn được không?',
    answer:
      'Được. Ngay sau khi vòng quay dừng lại, bạn có thể bấm xem chi tiết cấu trúc bảng điểm của tựa game đó hoặc mở bảng tính điểm trực tiếp trên BGScore để bắt đầu ván mới.',
  },
]

export default async function RandomGameWheelPage() {
  const seoPages = await fetchSeoPagesConfig()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Vòng quay chọn Board Game ngẫu nhiên — BGScore',
        url: `${SITE_URL}/random`,
        applicationCategory: 'GameApplication',
        operatingSystem: 'All',
        inLanguage: 'vi-VN',
        description: seoPages.random.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'VND',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${SITE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Vòng quay chọn Board Game',
            item: `${SITE_URL}/random`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: RANDOM_WHEEL_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RandomWheelClient faqs={RANDOM_WHEEL_FAQS} />
    </>
  )
}
