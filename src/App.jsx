import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import BrandLogo from './components/BrandLogo'
import Card from './components/Card'
import Proposal from './components/Proposal'
import ButtonDescription from './components/ButtonDescription'
import Blog from './components/Blog'
import BlogToggle from './components/BlogToggle'
import Team from './components/Team'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <body className='w-full h-full md:px-20 px-4'>
      <Header />
      <HeroSection />
      <BrandLogo />
      <ButtonDescription title="Services" description="At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include"/>
      <div className='grid md:grid-cols-2 gap-6'>
        <Card title="Search Enginer Optimization" img="/images/card1.png" bg="bg-gray-100" titleBg="bg-[#B9FF66] text-black"/>
        <Card title="Social Media Marketing" img="/images/Card2.png" bg="bg-[#B9FF66]" titleBg="bg-white text-black"/>
        <Card title="Content Marketing" img="/images/Card3.png" bg="bg-black" titleBg="bg-white text-black" titleColor="text-white"/>
        <Card title="Email Marketing" img="/images/Card4.png" bg="bg-gray-100" titleBg="bg-[#B9FF66] text-black"/>
        <Card title="PPC Advertising" img="/images/Card5.png" bg="bg-[#B9FF66]" titleBg="bg-white text-black" titleColor="text-black"/>
        <Card title="Analytics & Reporting" img="/images/Card6.png" bg="bg-black"  titleBg="bg-white text-black" titleColor="text-white"/>

      </div>
      <Proposal />
      <ButtonDescription title="Case Studies" description="Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies" />
    <Blog />
      <ButtonDescription title="Our Working Process" description="Step-by-Step Guide to Achieving Your Business Goals" />
      <BlogToggle title="01 Consultation" description="During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."/>
      <BlogToggle title="02 Research and Strategy Development" description="During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."/>
      <BlogToggle title="03 Implementation" description="During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."/>
      <BlogToggle title="04 Monitoring and Optimization" description="During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."/>
      <ButtonDescription title="Team" description="Meet the skilled and experienced team behind our successful digital marketing strategies" />
       <div className='grid md:grid-cols-3 gap-4'>
        <Team img="/public/images/team1.png" name='John smith' role="CEO & Founder" description="John is the visionary leader of our company, bringing over 15 years of experience in digital marketing and business strategy."/>
        <Team img="/public/images/team2.png" name='Jane Doe' role="Marketing Director" description="Jane leads our marketing initiatives with a focus on innovation and growth, ensuring all campaigns are aligned with our strategic goals."/>
        <Team img="/public/images/team3.png" name='Michael Brown' role="Content Strategist" description="Michael crafts compelling narratives that resonate with audiences, driving engagement and brand loyalty through thoughtful content creation."/>
        <Team img="/public/images/team4.png" name='Sarah Johnson' role="Social Media Manager" description="Sarah manages our social media presence, connecting with communities and building relationships that amplify our brand message."/>
        <Team img="/public/images/team5.png" name='David Lee' role="SEO Specialist" description="David optimizes our online presence to improve visibility and drive organic traffic, using data-driven strategies for maximum impact."/>
        <Team img="/public/images/team6.png" name='Emily Davis' role="PPC Expert" description="Emily specializes in paid advertising campaigns, leveraging analytics to maximize ROI and deliver measurable results for clients."/>

       </div>
    </body>
     
    </>
  )
}

export default App
