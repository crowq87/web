import React from 'react'
import {
  CBadge,
  CSidebar,
  CSidebarBrand,
  CSidebarHeader,
  CSidebarNav,
  CNavGroup,
  CNavItem,
  CNavTitle,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilCloudDownload, cilLayers, cilPuzzle, cilSpeedometer } from '@coreui/icons'

export const SidebarUnfoldableExample = () => {
  return (
    <CSidebar className="border-end" colorScheme="dark" unfoldable>
      <CSidebarHeader className="border-bottom">
        <CSidebarBrand>SideBar</CSidebarBrand>
      </CSidebarHeader>
      <CSidebarNav>
        <CNavTitle>Admin</CNavTitle>
        <CNavItem href="/admin">
          <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Dashboard
        </CNavItem>
        <CNavItem href="/admin/userstatus">
          <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> User Status{' '}
          <CBadge color="primary ms-auto">NEW</CBadge>
        </CNavItem>
        <CNavGroup
          toggler={
            <>
              <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Management
            </>
          }
        >
          <CNavItem href="/admin/reports">
            <span className="nav-icon">
              <span className="nav-icon-bullet"></span>
            </span>{' '}
            Reports
          </CNavItem>
          <CNavItem href="/admin/settings">
            <span className="nav-icon">
              <span className="nav-icon-bullet"></span>
            </span>{' '}
            Settings
          </CNavItem>
        </CNavGroup>
      </CSidebarNav>
    </CSidebar>
  )
}