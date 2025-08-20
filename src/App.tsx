import "./App.css"
import authorImg from "./assets/author-img.jpg";




function CardId(){
  return(
    <main className="main">
      <div className="container">
        <div className="card">
            <img className="author-img" src={authorImg} alt="preview author"/>
            <h1 className="authors-name">Cecilia Peace</h1>
            <p className="location"> Lagos state, Nigeria.</p>
            <p className="about-me">"Front-end developer and avid reader."</p>

     <div className="social-links">
  <a href="https://github.com/ceciliapeace" className="social-btn">GitHub</a>
  <a href="#" className="social-btn">Frontend Mentor</a>
  <a href="https://www.linkedin.com/in/chinemere-igboeli-376a98379/" className="social-btn">LinkedIn</a>
  <a href="https://x.com/cecilia2040496?s=21" className="social-btn">Twitter</a>
  <a href="https://www.instagram.com/iam.ceci_?igsh=MTN5MjJud2M2OXZmMw%3D%3D&utm_source=qr" className="social-btn">Instagram</a>
</div>

        </div>
      </div>
      </main>
  )
}

export default CardId

