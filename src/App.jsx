import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='main'>
      <nav className='navbar'>
        
    <div className="logo">Digital Marketing</div>

    <div className='links'>
        <a href="#">Home</a>
        <a href="#">Services</a>
        <a href="#">Projects</a>
        <a href="#">About Us</a>
        <a href="#">Blog</a>
    </div>

    <button className='btn'>Get a Quote</button>
      </nav>




      <section className='hero'>

           <div class="hero-text">
        <p class="heading"> Elevate Your Brand With Us</p>
        <h1>Empowering Your <br /> Success with <br/><span>Digital Expertise</span></h1>
        <p class="desc">
            We create powerful digital strategies to help your business grow,
            reach new audiences and dominate your market.
        </p>

        <div class="buttons">
            <button class=" btn btn-1">Explore More</button>
            <button class=" btn-2">View All Services</button>
        </div>
    </div>


    <div>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT22dqigNvdXrvQ_bZB4H2AExLWdlLJBy-0sw&s" alt="" />

    </div>
   
      </section>


      <section class='pt-20'>
        <div class = "h-100">

          <h3 class = "text-center font-bold">About Us</h3>
          <h1 class = "font-extrabold text-5xl text-center">
            Empowering yur Success <br /> with Digital Expertise 
          </h1>

          <div class = "flex mt-10">
            <div class = "flex-1 h-80">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT22dqigNvdXrvQ_bZB4H2AExLWdlLJBy-0sw&s" alt="" className='h-50 w-50' />
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT22dqigNvdXrvQ_bZB4H2AExLWdlLJBy-0sw&s" alt="" className='w' />

            </div>

             <div class = "flex-1 h-80 bg-yellow-600">

              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Amet tempore quaerat architecto aut vero cumque cupiditate recusandae soluta quam impedit, reiciendis odit exercitationem consectetur. Voluptates nulla eaque possimus molestiae itaque Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt, voluptate?

            </div>


          </div>

        </div>
      </section>



      <section class = "pt-40 pb-20 mt-20">
        <h1 className='text-center text-4xl'>Props Use</h1>

        <div className='flex gap-5'>

          <Card name="devansh " role= "Web Developer" phoneno = "909098797"/>
          <Card name="Shanu " role= "Software engineer" phoneno = "909098797"/>
          <Card name="Madhav " role= "Ai deveploer" phoneno = "909098797"/>
          <Card name="devansh " role= "Web Developer" phoneno = "909098797"/>
          <Card name="devansh " role= "Web Developer" phoneno = "909098797"/>
          </div>
      </section>










    </div>
  )
}

export default App