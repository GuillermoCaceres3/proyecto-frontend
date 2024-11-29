import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

const MySlider = () => {
    return (
        <Swiper
            spaceBetween={50}
            slidesPerView={1}
            onSlideChange={() => console.log('Slide changed')}
            onSwiper={(swiper) => console.log(swiper)}
        >
            <SwiperSlide>
                <img src="src/assets/img/kaboompics_croissants-puff-pastry-powdered-sugar-and-raspberries-13041.jpg"
                    alt="Slide 1"
                    style={{ width: '50%' }} />
            </SwiperSlide>
            <SwiperSlide>
                <img src="/path-to-image2.jpg" alt="Slide 2" />
            </SwiperSlide>
        </Swiper>
    );
};

export default MySlider;