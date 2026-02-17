'use client';
import { InformationCircleIcon as Icon } from '@heroicons/react/20/solid'

//bannerData'yı göstermek için süslü parantez kullanın.
//public klasöründe bulunan preview.png görselini inceleyin ve bileşenin doğru şekilde render edilip edilmediğini kontrol edin.
//Tailwind ile tasarımı geliştirmek için hangi değişiklikleri yapabilirsiniz? Örneğin "banner-wrapper" class'ı yerine arka plan rengi eklemek veya gölge efekti vermek için neler ekleyebilirsiniz?
export default function Banner() {
  const bannerData = {
    icon: <Icon className='h-5 w-5 text-blue-400' aria-hidden='true' />,
    version: 4,
    href: '/details',
  }

  return (
    <div className='bg-blue-50 rounded-md p-4 shadow-sm border border-blue-100 mx-4 mt-6'>
      <div className='flex'>
        <div className='shrink-0'>{bannerData.icon}</div>
        <div className='ml-3 flex-1 md:flex md:justify-between'>
          <p className='text-sm font-medium text-blue-800'>
            Yeni bir yazılım güncellemesi mevcuttur. Sürümdeki yenilikleri
            inceleyin
          </p>
          <p className='mt-3 text-sm md:ml-6 md:mt-0'>
            <a href={bannerData.href} className='font-medium text-blue-700 hover:text-blue-800'>
              Detaylar
              <span aria-hidden='true'> &rarr;</span>
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
