import MainSlider from '../components/MainSlider'
import CategoryBlocks from '../components/CategoryBlocks'
import ActualOffers from '../components/ActualOffers'

function HomePage() {
  return (
    <div className="wrapper_inner front wide_page">
      <div className="container_inner clearfix">
        <div className="middle">
          <MainSlider />
          <CategoryBlocks />
          <ActualOffers />
        </div>
      </div>
    </div>
  )
}

export default HomePage
