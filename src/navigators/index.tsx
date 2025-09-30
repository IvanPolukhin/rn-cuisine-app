import { NavigationContainer } from '@react-navigation/native';
import React, { FC } from 'react';
import AuthenticationNavigation from './authentication';
import DashboardNavigation from './dashboard';
import { useAppSelector } from '../store';

const RootNavigation: FC = () => {
  const token = useAppSelector((state) => state.auth.token);
  const isAuthorized = !!token;
  return (
    <NavigationContainer>
      {!isAuthorized && <AuthenticationNavigation />}
      {!!isAuthorized && <DashboardNavigation />}
    </NavigationContainer>
  );
};

export default RootNavigation;
