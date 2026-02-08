import React from 'react'
import Works from './subCmponents/works'

export default function HowItWorks() {
  return (
    <div id="howItWorks">
    <div className="firstWork">
        <h1>How It Works</h1>
        <p>Using our tools is simple and straightforward</p>
    </div>
    <div className="flex">
    <Works digit="1" heading="Choose Your Tool" para="Select from our collection of free online utilities that fits your needs."/>
    <div style={{height:"1px",backgroundColor:"silver",width:"100px",position:"relative",top:"50px"}} className='noneinphone'></div>
    <Works digit="2" heading="Input Your Data" para="Enter the required information or upload your file depending on the tool."/>
    <div style={{height:"1px",backgroundColor:"silver",width:"100px",position:"relative",top:"50px"}} className='noneinphone'></div>
    <Works digit="3" heading="Get Instant Results" para="Download or copy your result immediately with no waiting time."/>
    </div>
   </div>
  )
}
