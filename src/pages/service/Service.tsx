import React from 'react';
import Banner from '../../sections/common/Banner';
import SlidingTextOne from '../../sections/home-one/SlidingTextOne';
import ServiceInner from '../../sections/service/ServiceInner';
import LetsTalk from '../../sections/common/LetsTalk';

const Service: React.FC = () => {
    return (
        <>
            <Banner breadcrumb='Services' />
            <SlidingTextOne />
            {/* <ServiceInner sectionClass='services-one' /> */}
            {/* <ProcessInner sectionClass='services-page-process' /> */}
            {/* <ServiceInnerTwo sectionClass='services-four'/> */}
            <ServiceInner sectionClass='services-two'/>
            <LetsTalk />
        </>
    );
};

export default Service;