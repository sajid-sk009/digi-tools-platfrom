import { Suspense, useState } from 'react'
import './App.css'
import Banner from './Components/Sections/Banner/Banner'
import Tools from './Components/Sections/Tools/Tools'
import ToolsCard from './Components/Sections/ToolsCard/ToolsCard'

import User from './Components/Sections/User/User'
import Navbar from './Components/Shared/Navbar/Navbar'
import Steps from './Components/Sections/Steps/Steps'
import Pricing from './Components/Sections/Pricing/Pricing'
import Workflow from './Components/Sections/Workflow/Workflow'
import Footer from './Components/Shared/Footer/Footer'
import Cart from './Components/Sections/Cart/Cart'
import { ToastContainer } from 'react-toastify'

const fetchPromises = fetch('/data.json').then(res => res.json())


function App() {



  const [cardData, setCardData] = useState([]);

  return (
    <>
      <ToastContainer />
      <Navbar cardData={cardData} />
      <Banner />
      <User />
      <Suspense fallback={<div className='flex items-center justify-center min-h-[60vh] w-full'>
        <span className="loading loading-spinner loading-xl"></span>
      </div>}>
        <Tools
          fetchPromises={fetchPromises}
          cardData={cardData}
          setCardData={setCardData}
        />
      </Suspense>
      <Steps />
      <Pricing />
      <Workflow />
      <Footer />
    </>
  )
}

export default App
