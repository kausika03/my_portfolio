import 'boxicons/css/boxicons.min.css';
import Spline from '@splinetool/react-spline';

const Hero = () => {
  return (
    <main className="flex  lg:mt-20 flex-col lg:flex-row justify-between items-center min-h-[calc(90vh-6rem)]">
        <div data-aos="fade-right"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className="max-w-xl ml-[5%] z-10 mt-[90%] md:mt-[60%] lg:mt-0">
            {/* tag box with gradient border*/}
            <div className=' relative w-[95%] sm:w-48 h-10 bg-gradient-to-r from-[#656565] to-[#e99b63] shadow-[0_0_15px_rgba(255,255,255,0.4)] rounded-full'>
                <div className='absolute inset-[3px] bg-black rounded-full flex items-center justify-center gap-1'>
                    <i class='bx bx-diamond'></i> INTRODUCING

                </div>
            </div>

            {/* main heading */}
            <h1 className='text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-wider my-2'> 
                From Code to Cognition:
                <br/>
                Crafting the Future of AI 
            </h1>

            {/* description */}
            <p className='text-base sm:text-lg tracking-wider text-gray-400 max-w-[25rem] lg:max-w-[30rem] '>
                I craft adaptive AI, driven by a deep curiosity for what deep learning and computer vision can achieve.
            </p>

        </div> 

                {/* 3D Robot */}
                <div className="
                absolute 
                top-[0]
                bottom-0
                left-[3%]   /* mobile: center horizontally */ 
                w-full 
                lg:top-0 left-20%  /* laptop: move to right */
                
                h-[350px] 
                sm:h-[450px] 
                md:h-[550px] 
                lg:h-[650px] 
                xl:h-[750px] 
                

                pointer-events-none
                ">
                <Spline 
                
                    data-aos="fade-zoom-in"
                    data-aos-easing="ease-in-back"
                    data-aos-delay="1000"
                    data-aos-offset="0"
                    className="absolute top-[20] lg:top-0  bottom-0 lg:left-[25%] sm:left-[-2%]  h-full"
                    scene="https://prod.spline.design/56CruXR8wbwSxPTD/scene.splinecode"
                />
                </div>



    </main>
   )
}

export default Hero
