import { PageHead } from '../components/Layout'
import { Backdrop } from '../components/Backdrop'
import { Brief } from '../components/Interactive'
import { ServiceGrid } from '../components/Sections'

export default function Services() {
  return (
    <>
      <PageHead title="Services" lede="Eight services, one team. Start with the one you need today and add others when the work calls for them." />
      <section className="band band--first" aria-label="All services">
        <Backdrop shape="crest" flip /><div className="wrap"><ServiceGrid /></div></section>
      <Brief />
    </>
  )
}
