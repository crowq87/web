import React from 'react'
import { CContainer, CNavbar, CNavbarBrand } from '@coreui/react'

export const NavbarBrandExample = () => {
  return (
    <CNavbar className="bg-body-tertiary navbar" style={{ height: '70px', padding: '1rem 0' }}>
      <CContainer fluid>
        <CNavbarBrand className="mb-0 h1 text-white" style={{ fontSize: '1.5rem' }}>Admin Dashboard</CNavbarBrand>
      </CContainer>
      
    </CNavbar>
  
  )
}