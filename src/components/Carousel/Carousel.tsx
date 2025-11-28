import * as S from './styles'

const CustomDot = () => <div className="dot" />

const settings = {
  className: 'center',
  centerMode: true,
  infinite: false,
  slidesToShow: 1,
  dots: true,
  speed: 500,
  rows: 2,
  slidesPerRow: 3,
  responsive: [
    {
      breakpoint: 750,
      settings: {
        dots: true,
        rows: 1,
        slidesPerRow: 1,
        slidesToShow: 3,
        slidesToScroll: 1,
        initialSlide: 1
      }
    },
    {
      breakpoint: 600,
      settings: {
        dots: true,
        rows: 1,
        slidesPerRow: 1,
        slidesToShow: 1,
        slidesToScroll: 1,
        initialSlide: 1
      }
    }
  ],
  customPaging: CustomDot
}

const Carousel = ({ children }: { children: React.ReactNode }) => (
  <S.Slider {...settings}>{children}</S.Slider>
)

export default Carousel
