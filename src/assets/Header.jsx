import React from 'react'
import 
 {BsEnvelopeFill, BsPersonCircle, BsSearch, BsJustify}
  from 'react-icons/bs'

function Header({OpenSidebar}) {
  return (
   <header className='header'>
    <div className='menu-icon'>
         <BsJustify className='icon' onClick={OpenSidebar}/>
    </div>
    <div className='header-left'>
        <BsSearch className='icon'/>
    </div>
    <div className='header-right'>
  {/* Removed BsFillBillFill as it does not exist */}
  <BsEnvelopeFill className='icon'/>
        <BsPersonCircle className='icon'/>
    </div>
   </header>
  )
}

export default Header
