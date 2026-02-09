import Hero from './landingComp/Hero'
import Navigation from './landingComp/Navigation'

// relative h-[90vh] bg-cover bg-center bg-linear-to-r flex items-center justify-center" style={{backgroundImage: "url('./public/images/hero.jpg')"}}

export default function Landing(){
    return(
        <div className="h-[90vh] bg-[url('./public/images/hero.jpg')] bg-cover bg-center relative flex items-center justify-center" style={{backgroundImage: "url('./images/hero.jpg')"}}>
            <div className="absolute inset-0 bg-linear-to-b from-black/70 to-transparent"/>
            <Navigation />
            <Hero />
        </div>
    )
}