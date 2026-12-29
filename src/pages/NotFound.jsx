import { Arrow, Btn, PageHead } from '../components/Layout'
import { Drio } from '../components/Interactive'

const say = ['I looked everywhere.', 'Still not here.', 'Maybe try the home page?']

export default function NotFound() {
  return (
    <PageHead title="Page not found" lede="This page does not exist. It may have moved when we rebuilt the site." picture={<Drio say={say} />}>
      <div className="btns"><Btn href="/">Go to the home page <Arrow /></Btn><Btn href="/services" tone="line">See our services</Btn></div>
    </PageHead>
  )
}
