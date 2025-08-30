import React from 'react'
import Video from '../components/home/Video'
import HomeBottom from '../components/home/HomeBottom'
import HomeHeroText from '../components/home/HomeHeroText'

const Home = () => {
  return (
    <div>
      <div className='h-screen w-screen fixed'>
        <Video/>
      </div>
      <div className='h-screen justify-between w-screen relative flex flex-col overflow-hidden pb-5'>
        <HomeHeroText/>
        <HomeBottom/>

      </div>
    </div>
  )
}

export default Home