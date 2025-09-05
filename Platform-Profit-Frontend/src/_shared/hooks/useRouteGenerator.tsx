/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { RootState } from "store";
import { useSelector } from 'react-redux';
import { AuthState } from 'store/authSlice';
import { RouteType } from "@models/route.model";
import { Navigate, Route } from "react-router-dom";

const useRouteGenerator = () => {

  const authState = useSelector((state: RootState) => state.auth) as AuthState;

  const getRoutes = (
    routes: RouteType[],
    currentPath?: string,
    bypassPath?: string
  ) => {
    const userRoles: string | string[] | undefined = authState.user?.role;
    let isAuthorized = false;

    return routes.map((prop, key) => {
      const Element = prop.component;

      if (prop.roles) {
        isAuthorized = getAuthorization(prop.roles, userRoles);

      } else {
        isAuthorized = true;
      }

      return (
        <Route
          key={key}
          path={prop.path}
          element={
            !isAuthorized ? (
              <div>unauthorized</div>
            ) : prop.redirectTo ? (
              bypassPath ? (
                <Navigate to={bypassPath + prop.redirectTo} />
              ) : (
                <Navigate to={navigatePath(currentPath, prop?.redirectTo)} />
              )
            ) : Element ? (
              <>
                <Element />
              </>
            ) : null
          }
        />
      );
    });
  };

  const navigatePath = (currentPath: string = "", navigateTo: string = "") => {
    const normalizedCurrentPath = currentPath.endsWith("/")
      ? currentPath
      : `${currentPath}/`;
    const parentPath = normalizedCurrentPath.substring(0, normalizedCurrentPath.lastIndexOf("/"));
    return `${parentPath}${navigateTo}`;
  };

  const getAuthorization = (
    authorizedRoles?: string[],
    userRoles?: string | string[]
  ) => {
    if (!userRoles) return true;
    return authorizedRoles
      ? Array.isArray(userRoles)
        ? userRoles.some((role) => authorizedRoles.includes(role))
        : authorizedRoles.includes(userRoles)
      : true;
  };

  return {
    getRoutes
  };
}

export default useRouteGenerator;