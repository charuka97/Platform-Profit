/*
 *   Copyright (c) 2024 
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { FC } from 'react'
import { Link } from 'react-router-dom';
import { routes } from '@utils/routes';

const SideMenu: FC = () => {
  return (
    <div className="flex flex-col gap-3">
      <Link to={routes.PROFILE}>Profile</Link>
      <Link to={routes.BOOKMARK}>Bookmarks</Link>
      <Link to={routes.CHANGE_PASSWORD}>Change Password</Link>
    </div>
  )
}

export default SideMenu