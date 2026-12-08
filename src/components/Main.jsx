import Hero from './Hero'
// import Definition from './Definition'
import Features from './Features'
import Audience from './Audience'
import Steps from './Steps'
import NaturalAudio from './NaturalAudio'
import Testimonials from './Testimonials'
import Faq from './Faq'
import DeferredContact from './DeferredContact'

const Main = ({ content }) => {
  return (
    <>
        <Hero content={content.hero} />
        <Features content={content.features} />
        <Audience content={content.audience} />
        <Steps content={content.steps} />
        <NaturalAudio content={content.naturalAudio} />
        <Testimonials content={content.testimonials} />
        <Faq content={content.faq} />
        {/* <Definition content={content.definition} /> */}
        <DeferredContact content={content.contact} />
    </>
  )
}

export default Main
