import React from 'react';
import Header from '../../sections/common/Header';
import BannerOne from '../../sections/home-one/BannerOne';
import SlidingTextOne from '../../sections/home-one/SlidingTextOne';
import ServiceOne from '../../sections/home-one/ServiceOne';
import WhychooseOne from '../../sections/home-one/WhychooseOne';
import Booking from '../../sections/common/Booking';
import TestimonialOne from '../../sections/home-one/TestimonialOne';
import FaqOne from '../../sections/home-one/FaqOne';
import Footer from '../../sections/common/Footer';
import StrickyHeader from '../../sections/common/StrickyHeader';

const HomeOne: React.FC = () => {
    return (
        <div className='page-wrapper'>
            <Header />
            <BannerOne />
            <SlidingTextOne />
            <ServiceOne />
            {/* <AboutOne /> */}
            {/* <ProcessOne /> */}
            <Booking />
            <WhychooseOne />
            {/* <ListingOne /> */}
            {/* <VideoOne /> */}
            {/* <PricingOne /> */}
            <TestimonialOne />
            <FaqOne />
            {/* <LetsTalk /> */}
            {/* <TeamOne /> */}
            {/* <DownloadApp /> */}
            {/* <BrandOne /> */}
            {/* <BlogOne /> */}
            {/* <Gallery /> */}
            <Footer />
            <StrickyHeader />
        </div>
    );
};

export default HomeOne;