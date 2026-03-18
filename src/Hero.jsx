import heroImg from "./assets/hero.svg"
const Hero =()=>{
  return <section className="hero">
    <div className="hero-center">
      <div className="hero-title">
        <h1>Contentful CMS</h1>
        <p>
          Slow cooker symphony simmering softly cassette tape comeback truffle oil tears (of laughter) wholeheartedly wheat-free chai latte love letter recycled denim dream sustainable sock search satisfied lo-fi beats and existential dread minimalist mug moment manifested hand-knitted happiness mustache wax magic farm-to-table feast for friends soy wax candle calamity contained (mostly, minor soot smudge) soy sauce substitute saga hella hyped haiku hangover healed black metal meditation. 
        </p>
      </div>
      <div className="img-container">
        <img src={heroImg} alt="woman and the browser"className="img"/>

      </div>
    </div>
  </section>
}
export default Hero