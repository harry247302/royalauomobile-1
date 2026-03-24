import React from 'react';
import Banner from '../../sections/common/Banner';
import TestimonianInner from '../../sections/about/TestimonianInner';
import LetsTalk from '../../sections/common/LetsTalk';
import ServiceInner from '../../sections/service/ServiceInner';
import BookingInner from '../../sections/booking/BookingInner';

const About: React.FC = () => {
    return (
        <>
            <Banner breadcrumb='About Us' />
            {/* <AboutInner /> */}
            <ServiceInner sectionClass='services-one' />
            <BookingInner />
            {/* <ListingInner/> */}
            {/* <TeamInner /> */}
            <TestimonianInner />
            <LetsTalk />
            {/* <BlogOne /> */}
        </>
    );
};

export default About;